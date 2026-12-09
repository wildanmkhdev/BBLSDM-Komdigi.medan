import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import PengumumanList, { type PengumumanItem } from "./PengumumanList";
import type { PriorityLevel } from "@prisma/client";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Pengumuman Resmi",
  description:
    "Pengumuman resmi terkait sertifikasi, rekrutmen magang, layanan publik, pelatihan, dan kebijakan BBLSDM Komdigi Medan.",
  alternates: { canonical: "/informasi/pengumuman" },
};

export default async function PengumumanPage() {
  let dbPengumuman: {
    id: string;
    title: string;
    category: string;
    content: string;
    priority: PriorityLevel;
    createdAt: Date;
    attachment: { publicUrl: string; fileSize: bigint } | null;
  }[] = [];
  try {
    dbPengumuman = await prisma.pengumuman.findMany({
      where: { isPublished: true },
      orderBy: [
        { priority: "asc" }, // HIGH first
        { createdAt: "desc" },
      ],
      select: {
        id: true,
        title: true,
        category: true,
        content: true,
        priority: true,
        createdAt: true,
        attachment: { select: { publicUrl: true, fileSize: true } },
      },
    });
  } catch (error) {
    console.error("Error fetching announcements:", error);
  }

  const pengumumanData: PengumumanItem[] = dbPengumuman.map((item) => {
    const sizeKB = item.attachment
      ? (Number(item.attachment.fileSize) / 1024).toFixed(0)
      : null;

    return {
      id: item.id,
      title: item.title,
      category: item.category,
      date: new Date(item.createdAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      fileSize: sizeKB ? `${sizeKB} KB` : "1.0 MB",
      fileFormat: "PDF",
      downloadUrl: item.attachment?.publicUrl || undefined,
      priority: item.priority === "HIGH" ? "high" : "normal",
      content: item.content,
    };
  });

  return <PengumumanList initialPengumuman={pengumumanData} />;
}
