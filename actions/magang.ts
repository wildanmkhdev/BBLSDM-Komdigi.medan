"use server";

import prisma from "@/lib/prisma";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { assertWriter, authorizeWriter, getCurrentUser } from "@/lib/authz";

const magangSubmitSchema = z.object({
  fullName: z.string().min(3, "Nama lengkap minimal 3 karakter"),
  email: z
    .string()
    .email("Format email tidak valid")
    .transform((value) => value.trim().toLowerCase()),
  phone: z.string().min(8, "Nomor telepon minimal 8 karakter"),
  institution: z.string().min(2, "Nama institusi/sekolah minimal 2 karakter"),
  major: z.string().min(2, "Jurusan/prodi wajib diisi"),
  semester: z.string().min(1, "Semester wajib dipilih"),
  periode: z.string().min(1, "Periode magang wajib dipilih"),
  motivation: z.string().min(10, "Motivasi magang minimal 10 karakter"),
  proposalId: z.string().uuid("Wajib mengunggah Surat Pengantar (PDF)").optional().nullable(),
});

export async function getMagangInfo() {
  try {
    const info = await prisma.magangInfo.findFirst({
      where: { id: 1 },
    });

    return info;
  } catch (error) {
    console.error("Failed to fetch magang info:", error);
    return null;
  }
}

export async function updateMagangInfo(formData: {
  description: string;
  requirements: string;
  procedureJson: string;
  isOpen: boolean;
}) {
  const denied = await authorizeWriter();
  if (denied) return denied;
  try {
    await prisma.magangInfo.upsert({
      where: { id: 1 },
      update: {
        description: formData.description,
        requirements: formData.requirements,
        procedure: formData.procedureJson,
        isOpen: formData.isOpen,
      },
      create: {
        id: 1,
        description: formData.description,
        requirements: formData.requirements,
        procedure: formData.procedureJson,
        isOpen: formData.isOpen,
      },
    });
    revalidatePath("/layanan/magang");
    revalidatePath("/admin/magang");
    return { success: true };
  } catch (error) {
    console.error("Error updating magang info:", error);
    return { success: false, error: "Gagal memperbarui info magang" };
  }
}

export async function submitPendaftaranMagang(data: z.infer<typeof magangSubmitSchema>) {
  try {
    const user = await getCurrentUser();

    if (!user?.id || user.status !== "ACTIVE" || !user.email) {
      return {
        success: false,
        error: "Silakan masuk ke akun Anda sebelum mendaftar magang.",
      };
    }

    const validated = magangSubmitSchema.parse(data);
    const normalizedEmail = validated.email.trim().toLowerCase();

    if (normalizedEmail !== user.email.trim().toLowerCase()) {
      return {
        success: false,
        error: "Email pendaftaran harus sama dengan email akun yang sedang masuk.",
      };
    }

    const info = await prisma.magangInfo.findUnique({ where: { id: 1 } });
    if (info && !info.isOpen) {
      return {
        success: false,
        error: "Pendaftaran magang sedang ditutup.",
      };
    }

    if (!validated.proposalId) {
      return {
        success: false,
        error: "Wajib mengunggah Surat Pengantar (PDF) dari Kampus/Sekolah.",
      };
    }

    const proposal = await prisma.media.findUnique({
      where: { id: validated.proposalId },
      select: { id: true, mimeType: true, uploadedBy: true },
    });

    if (
      !proposal ||
      proposal.mimeType !== "application/pdf" ||
      proposal.uploadedBy !== user.id
    ) {
      return {
        success: false,
        error: "Berkas Surat Pengantar tidak valid. Silakan unggah ulang.",
      };
    }

    // Map selected period string to start/end dates
    let periodStart = new Date("2026-08-01");
    let periodEnd = new Date("2026-10-31");

    if (validated.periode === "november-januari-2027") {
      periodStart = new Date("2026-11-01");
      periodEnd = new Date("2027-01-31");
    } else if (validated.periode === "februari-april-2027") {
      periodStart = new Date("2027-02-01");
      periodEnd = new Date("2027-04-30");
    }

    const existingApplication = await prisma.pendaftaranMagang.findFirst({
      where: {
        email: normalizedEmail,
        status: { in: ["PENDING", "ACCEPTED"] },
      },
      select: { id: true },
    });

    if (existingApplication) {
      return {
        success: false,
        error:
          "Email ini sudah memiliki pendaftaran magang yang sedang diproses atau diterima.",
      };
    }

    const application = await prisma.pendaftaranMagang.create({
      data: {
        fullName: validated.fullName,
        email: normalizedEmail,
        phone: validated.phone,
        institution: validated.institution,
        major: validated.major,
        faculty: `Semester ${validated.semester}`,
        periodStart,
        periodEnd,
        motivation: validated.motivation,
        proposalId: validated.proposalId || null,
        status: "PENDING",
        currentStep: 2,
      },
    });

    revalidatePath("/admin/magang");
    return { success: true, application };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.flatten().fieldErrors };
    }
    console.error("Magang submit error:", error);
    return { success: false, error: "Gagal menyimpan pendaftaran magang" };
  }
}

import { Prisma } from "@prisma/client";

export async function getMagangApplications(): Promise<Prisma.PendaftaranMagangGetPayload<{ include: { proposal: true; suratBalasan: true } }>[]> {
  await assertWriter();
  try {
    return await prisma.pendaftaranMagang.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        proposal: true,
        suratBalasan: true,
      }
    });
  } catch (error) {
    console.error("Error getting magang applications:", error);
    return [];
  }
}

export async function updateApplicationStatus(id: string, status: "ACCEPTED" | "REJECTED" | "PENDING", rejectionReason?: string) {
  const denied = await authorizeWriter();
  if (denied) return denied;
  try {
    const reviewer = await getCurrentUser();
    await prisma.pendaftaranMagang.update({
      where: { id },
      data: { 
        status,
        rejectionReason: status === "REJECTED" ? rejectionReason : null,
        reviewedAt: new Date(),
        reviewedBy: reviewer?.id ?? null,
      },
    });
    revalidatePath("/admin/magang");
    return { success: true };
  } catch (error) {
    console.error("Error updating application status:", error);
    return { success: false, error: "Gagal merubah status pendaftaran" };
  }
}

export async function updateApplicationStep(id: string, nextStep: number) {
  const denied = await authorizeWriter();
  if (denied) return denied;
  try {
    const application = await prisma.pendaftaranMagang.findUnique({
      where: { id },
    });

    if (!application) {
      return { success: false, error: "Pendaftaran tidak ditemukan" };
    }

    let statusUpdate = application.status;

    if (nextStep === 5) {
      statusUpdate = "ACCEPTED";
    } else if (nextStep < 5 && application.status === "ACCEPTED") {
      statusUpdate = "PENDING";
    }

    await prisma.pendaftaranMagang.update({
      where: { id },
      data: { 
        currentStep: nextStep,
        status: statusUpdate
      }
    });

    revalidatePath("/admin/magang");
    revalidatePath("/layanan/magang");
    return { success: true };
  } catch (error) {
    console.error("Error updating step:", error);
    return { success: false, error: "Gagal memperbarui progres step" };
  }
}

export async function updateApplicationStatusDetailed(
  id: string,
  status: "ACCEPTED" | "REJECTED" | "PENDING",
  rejectionReason?: string
) {
  const denied = await authorizeWriter();
  if (denied) return denied;
  try {
    const dataUpdate: Prisma.PendaftaranMagangUpdateInput = {
      status,
    };

    const reviewer = await getCurrentUser();
    dataUpdate.reviewer = reviewer?.id
      ? { connect: { id: reviewer.id } }
      : { disconnect: true };

    if (status === "ACCEPTED") {
      dataUpdate.currentStep = 5;
      dataUpdate.reviewedAt = new Date();
      dataUpdate.rejectionReason = null;
    } else if (status === "REJECTED") {
      dataUpdate.currentStep = 4;
      dataUpdate.rejectionReason = rejectionReason || "Berkas tidak sesuai kriteria";
      dataUpdate.reviewedAt = new Date();
    } else { // PENDING
      dataUpdate.currentStep = 1;
      dataUpdate.rejectionReason = null;
      dataUpdate.reviewedAt = null;
      dataUpdate.reviewer = { disconnect: true };
    }

    await prisma.pendaftaranMagang.update({
      where: { id },
      data: dataUpdate,
    });

    revalidatePath("/admin/magang");
    revalidatePath("/layanan/magang");
    return { success: true };
  } catch (error) {
    console.error("Error updating status detailed:", error);
    return { success: false, error: "Gagal memperbarui status pendaftaran" };
  }
}

export async function linkSuratBalasan(id: string, mediaId: string) {
  const denied = await authorizeWriter();
  if (denied) return denied;
  try {
    await prisma.pendaftaranMagang.update({
      where: { id },
      data: { 
        suratBalasanId: mediaId,
        currentStep: 5,
        status: "ACCEPTED",
      }
    });

    revalidatePath("/admin/magang");
    revalidatePath("/layanan/magang");
    return { success: true };
  } catch (error) {
    console.error("Error linking surat balasan:", error);
    return { success: false, error: "Gagal menghubungkan surat balasan" };
  }
}

export async function unlinkSuratBalasan(id: string) {
  const denied = await authorizeWriter();
  if (denied) return denied;
  try {
    await prisma.pendaftaranMagang.update({
      where: { id },
      data: { 
        suratBalasanId: null,
      }
    });

    revalidatePath("/admin/magang");
    revalidatePath("/layanan/magang");
    return { success: true };
  } catch (error) {
    console.error("Error unlinking surat balasan:", error);
    return { success: false, error: "Gagal menghapus surat balasan" };
  }
}

