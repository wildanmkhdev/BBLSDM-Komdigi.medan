import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const publicRoutes: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "", changeFrequency: "daily", priority: 1.0 },
  { path: "/profil/sejarah", changeFrequency: "monthly", priority: 0.7 },
  { path: "/profil/visi-misi", changeFrequency: "monthly", priority: 0.7 },
  { path: "/profil/tugas-fungsi", changeFrequency: "monthly", priority: 0.7 },
  { path: "/profil/struktur-organisasi", changeFrequency: "monthly", priority: 0.7 },
  { path: "/profil/wilayah-kerja", changeFrequency: "monthly", priority: 0.8 },
  { path: "/informasi/berita", changeFrequency: "daily", priority: 0.9 },
  { path: "/informasi/pengumuman", changeFrequency: "daily", priority: 0.9 },
  { path: "/informasi/galeri", changeFrequency: "weekly", priority: 0.8 },
  { path: "/informasi/media-sosial", changeFrequency: "weekly", priority: 0.7 },
  { path: "/layanan/pelatihan", changeFrequency: "daily", priority: 0.9 },
  { path: "/layanan/magang", changeFrequency: "weekly", priority: 0.9 },
  { path: "/layanan/faq", changeFrequency: "monthly", priority: 0.7 },
  { path: "/layanan/feedback", changeFrequency: "monthly", priority: 0.6 },
  { path: "/publikasi/lakip", changeFrequency: "yearly", priority: 0.6 },
  { path: "/publikasi/laptah", changeFrequency: "yearly", priority: 0.6 },
  { path: "/publikasi/buku-putih", changeFrequency: "yearly", priority: 0.6 },
  { path: "/publikasi/ict-indikator", changeFrequency: "yearly", priority: 0.6 },
  { path: "/publikasi/penelitian", changeFrequency: "monthly", priority: 0.6 },
  { path: "/statistik/kinerja", changeFrequency: "monthly", priority: 0.6 },
  { path: "/statistik/peserta", changeFrequency: "monthly", priority: 0.6 },
  { path: "/staf", changeFrequency: "monthly", priority: 0.6 },
  { path: "/kontak", changeFrequency: "monthly", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return publicRoutes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
