import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import GaleriList, { type GaleriItem } from "./GaleriList";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Galeri Kegiatan Instansi",
  description:
    "Dokumentasi foto kegiatan resmi, pelatihan vokasi, sertifikasi, kunjungan kerja, dan aktivitas BBLSDM Komdigi Medan.",
  alternates: { canonical: "/informasi/galeri" },
};

export default async function GaleriPage() {
  type GaleriAlbumRow = {
    id: string;
    title: string;
    category: string;
    description: string | null;
    eventDate: Date | null;
    coverPhoto: { publicUrl: string } | null;
    photos: { media: { publicUrl: string } }[];
  };
  let dbAlbums: GaleriAlbumRow[] = [];
  try {
    dbAlbums = await prisma.galeriAlbum.findMany({
      where: { isPublished: true },
      orderBy: { eventDate: "desc" },
      select: {
        id: true,
        title: true,
        category: true,
        description: true,
        eventDate: true,
        coverPhoto: { select: { publicUrl: true } },
        photos: {
          select: { media: { select: { publicUrl: true } } },
          orderBy: { orderIndex: "asc" },
        },
      },
    });
  } catch (error) {
    console.error("Error fetching gallery albums:", error);
  }

  const galeriData: GaleriItem[] = dbAlbums.map((item) => {
    // Array of image URLs for slideshow
    const slideImages = item.photos.map((p: { media: { publicUrl: string } }) => p.media.publicUrl);
    // Ensure at least one image exists (cover or the first photo)
    const mainCover = item.coverPhoto?.publicUrl || slideImages[0] || "/logo%20komdigi.png";

    return {
      id: item.id,
      title: item.title,
      category: item.category,
      date: item.eventDate
        ? new Date(item.eventDate).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })
        : "Baru saja",
      image: mainCover,
      images: slideImages.length > 0 ? slideImages : [mainCover],
      desc: item.description || "",
    };
  });

  return <GaleriList initialGaleri={galeriData} />;
}
