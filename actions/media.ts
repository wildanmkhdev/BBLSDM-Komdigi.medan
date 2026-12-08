"use server";

import prisma from "@/lib/prisma";
import { supabaseAdmin, getBucketForMimeType } from "@/lib/supabase";
import { revalidatePath } from "next/cache";
import { randomUUID } from "crypto";
import {
  assertWriter,
  authorizeWriter,
  getCurrentUser,
} from "@/lib/authz";

export type UploadPurpose = "cms" | "magang";

const MAX_CMS_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const MAX_MAGANG_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const CMS_ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "video/mp4",
  "video/webm",
]);

function sanitizeFileName(fileName: string) {
  const baseName = fileName.split(/[\\/]/).pop() || "file";
  return baseName
    .normalize("NFKD")
    .replace(/[^\w.\-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "")
    .slice(0, 150) || "file";
}

function resolveMediaType(mimeType: string) {
  if (mimeType.startsWith("image/")) return "IMAGE" as const;
  if (mimeType.startsWith("video/")) return "VIDEO" as const;
  if (mimeType === "application/pdf") return "DOCUMENT" as const;
  return "OTHER" as const;
}

/**
 * Upload file ke Supabase Storage bucket yang sesuai:
 * - Gambar  → bucket "images"
 * - Dokumen → bucket "documents"
 *
 * `purpose`:
 * - "cms"    → wajib login sebagai admin/editor/author, maks 10 MB
 * - "magang" → wajib login (akun pendaftar), hanya PDF, maks 5 MB
 */
export async function uploadFile(
  formData: FormData,
  purpose: UploadPurpose = "cms"
) {
  try {
    const user = await getCurrentUser();

    if (!user?.id || user.status !== "ACTIVE") {
      return {
        success: false,
        error: "Sesi tidak valid. Silakan masuk terlebih dahulu.",
      };
    }

    if (purpose === "cms") {
      const denied = await authorizeWriter();
      if (denied) return denied;
    }

    const file = formData.get("file");
    const altText = (formData.get("altText") as string) || "";
    const caption = (formData.get("caption") as string) || "";

    if (!(file instanceof File) || file.size === 0) {
      return { success: false, error: "Pilih file yang valid" };
    }

    const mimeType = file.type;
    const maxSize =
      purpose === "magang" ? MAX_MAGANG_FILE_SIZE : MAX_CMS_FILE_SIZE;

    if (file.size > maxSize) {
      return {
        success: false,
        error: `Ukuran file maksimal ${Math.round(maxSize / 1024 / 1024)} MB`,
      };
    }

    if (purpose === "magang" && mimeType !== "application/pdf") {
      return {
        success: false,
        error: "Surat Pengantar wajib berupa file PDF",
      };
    }

    if (purpose === "magang" && !/\.pdf$/i.test(file.name)) {
      return {
        success: false,
        error: "Ekstensi file Surat Pengantar harus .pdf",
      };
    }

    if (purpose === "cms" && !CMS_ALLOWED_MIME_TYPES.has(mimeType)) {
      return {
        success: false,
        error: "Tipe file tidak diizinkan. Gunakan gambar, PDF, dokumen, atau video.",
      };
    }

    const fileSize = BigInt(file.size);
    const bucket = getBucketForMimeType(mimeType);

    // Prefix folder terpisah agar file pendaftar tidak bercampur dengan aset CMS.
    const folder = purpose === "magang" ? "magang" : "cms";
    const uniqueName = `${folder}/${Date.now()}-${randomUUID()}-${sanitizeFileName(
      file.name
    )}`;

    // Konversi File ke ArrayBuffer lalu ke Uint8Array untuk Supabase upload
    const arrayBuffer = await file.arrayBuffer();
    const fileBuffer = new Uint8Array(arrayBuffer);

    // Upload ke Supabase Storage (pakai service role agar bypass RLS)
    const { error: uploadError } = await supabaseAdmin.storage
      .from(bucket)
      .upload(uniqueName, fileBuffer, {
        contentType: mimeType,
        upsert: false,
      });

    if (uploadError) {
      console.error("Supabase upload error:", uploadError);
      return {
        success: false,
        error: `Gagal mengunggah file: ${uploadError.message}`,
      };
    }

    // Ambil public URL dari Supabase CDN
    const { data: urlData } = supabaseAdmin.storage
      .from(bucket)
      .getPublicUrl(uniqueName);
    const publicUrl = urlData.publicUrl;
    const storageKey = `${bucket}/${uniqueName}`;

    // Simpan record di database
    const media = await prisma.media.create({
      data: {
        originalName: file.name,
        storageKey,
        publicUrl,
        mimeType,
        fileSize,
        type: resolveMediaType(mimeType),
        altText,
        caption,
        uploadedBy: user.id,
      },
    });

    revalidatePath("/admin/media");

    return {
      success: true,
      media: {
        id: media.id,
        publicUrl: media.publicUrl,
        originalName: media.originalName,
      },
    };
  } catch (error) {
    console.error("Upload error:", error);
    return { success: false, error: "Gagal mengunggah file ke Supabase Storage" };
  }
}

import { Media } from "@prisma/client";

export type SafeMedia = Omit<Media, "fileSize"> & { fileSize: number };

export async function getMediaList(): Promise<SafeMedia[]> {
  await assertWriter();
  try {
    const items = await prisma.media.findMany({
      orderBy: { createdAt: "desc" },
    });
    // Safely map BigInt to number for JSON serialization
    return items.map((item) => ({
      ...item,
      fileSize: Number(item.fileSize),
    }));
  } catch (error) {
    console.error("Error getting media list:", error);
    return [];
  }
}

async function countMediaReferences(id: string) {
  const [
    banners,
    publikasiThumbnails,
    publikasiFiles,
    infografis,
    settings,
    beritaThumbnails,
    beritaOgImages,
    pengumuman,
    albumCovers,
    galeriPhotos,
    pelatihanThumbnails,
    pelatihanBrochures,
    magangCv,
    magangProposal,
    magangSurat,
    sejarahPhotos,
    jabatanPhotos,
    wilayahPhotos,
    stafPhotos,
    aplikasiLogos,
  ] = await Promise.all([
    prisma.banner.count({ where: { imageId: id } }),
    prisma.publikasi.count({ where: { thumbnailId: id } }),
    prisma.publikasi.count({ where: { fileId: id } }),
    prisma.infografis.count({ where: { imageId: id } }),
    prisma.settings.count({
      where: {
        OR: [
          { siteLogoId: id },
          { siteFaviconId: id },
          { seoOgImageId: id },
        ],
      },
    }),
    prisma.berita.count({ where: { thumbnailId: id } }),
    prisma.berita.count({ where: { ogImageId: id } }),
    prisma.pengumuman.count({ where: { attachmentId: id } }),
    prisma.galeriAlbum.count({ where: { coverPhotoId: id } }),
    prisma.galeriPhoto.count({ where: { mediaId: id } }),
    prisma.pelatihan.count({ where: { thumbnailId: id } }),
    prisma.pelatihan.count({ where: { brochureId: id } }),
    prisma.pendaftaranMagang.count({ where: { cvId: id } }),
    prisma.pendaftaranMagang.count({ where: { proposalId: id } }),
    prisma.pendaftaranMagang.count({ where: { suratBalasanId: id } }),
    prisma.sejarahPhoto.count({ where: { mediaId: id } }),
    prisma.jabatanNode.count({ where: { photoId: id } }),
    prisma.wilayahKerja.count({ where: { photoId: id } }),
    prisma.staf.count({ where: { photoId: id } }),
    prisma.aplikasi.count({ where: { logoId: id } }),
  ]);

  return (
    banners +
    publikasiThumbnails +
    publikasiFiles +
    infografis +
    settings +
    beritaThumbnails +
    beritaOgImages +
    pengumuman +
    albumCovers +
    galeriPhotos +
    pelatihanThumbnails +
    pelatihanBrochures +
    magangCv +
    magangProposal +
    magangSurat +
    sejarahPhotos +
    jabatanPhotos +
    wilayahPhotos +
    stafPhotos +
    aplikasiLogos
  );
}

/**
 * Hapus media dari database DAN dari Supabase Storage bucket.
 * Record DB dihapus lebih dulu; jika masih dipakai record lain, operasi
 * dibatalkan agar file tidak hilang sementara referensi masih ada.
 */
export async function deleteMedia(id: string) {
  const denied = await authorizeWriter();
  if (denied) return denied;

  try {
    const media = await prisma.media.findUnique({ where: { id } });

    if (!media) {
      return { success: false, error: "Media tidak ditemukan" };
    }

    const references = await countMediaReferences(id);
    if (references > 0) {
      return {
        success: false,
        error:
          "Media masih digunakan oleh konten lain. Hapus atau ganti referensinya terlebih dahulu.",
      };
    }

    await prisma.media.delete({ where: { id } });

    // Parse bucket name dan file path dari storageKey
    // storageKey format: "images/cms/filename.jpg" atau "documents/magang/filename.pdf"
    // Format lama (local): "local-uploads/filename.jpg" — skip storage delete
    const parts = media.storageKey.split("/");
    const bucket = parts[0];
    const filePath = parts.slice(1).join("/");

    if (bucket !== "local-uploads" && filePath) {
      const { error: storageError } = await supabaseAdmin.storage
        .from(bucket)
        .remove([filePath]);

      if (storageError) {
        // Log tapi jangan gagalkan operasi: record DB sudah terhapus.
        console.warn("Supabase storage delete warning:", storageError.message);
      }
    }

    revalidatePath("/admin/media");
    return { success: true };
  } catch (error) {
    console.error("Error deleting media:", error);
    return { success: false, error: "Gagal menghapus media" };
  }
}