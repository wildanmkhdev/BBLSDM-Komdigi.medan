import React from "react";
import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import BeritaList, { type BeritaItem } from "./BeritaList";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Berita & Artikel Terkini",
  description:
    "Informasi liputan kegiatan resmi, kemitraan strategis, dan perkembangan program akselerasi SDM digital oleh BBLSDM Komdigi Medan.",
  alternates: { canonical: "/informasi/berita" },
};

export default async function BeritaPage() {
  let dbBerita: {
    id: string;
    title: string;
    excerpt: string | null;
    content: string;
    authorName: string | null;
    publishedAt: Date | null;
    kategori: { name: string } | null;
    thumbnail: { publicUrl: string } | null;
  }[] = [];
  try {
    dbBerita = await prisma.berita.findMany({
      where: { status: "PUBLISHED" },
      select: {
        id: true,
        title: true,
        excerpt: true,
        content: true,
        authorName: true,
        publishedAt: true,
        kategori: { select: { name: true } },
        thumbnail: { select: { publicUrl: true } },
      },
      orderBy: { publishedAt: "desc" },
    });
  } catch (error) {
    console.error("Error fetching news:", error);
  }

  const beritaData: BeritaItem[] = dbBerita.map((item) => ({
    id: item.id,
    title: item.title,
    category: item.kategori?.name || "Berita",
    date: item.publishedAt
      ? new Date(item.publishedAt).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "Baru saja",
    image: item.thumbnail?.publicUrl || "/logo%20komdigi.png",
    snippet: item.excerpt || "",
    content: item.content,
    author: item.authorName || "Humas BBLSDM",
  }));

  return <BeritaList initialBerita={beritaData} />;
}
