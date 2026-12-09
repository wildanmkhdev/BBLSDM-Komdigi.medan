import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ — Pertanyaan yang Sering Diajukan",
  description:
    "Jawaban atas pertanyaan umum seputar pelatihan, sertifikasi kompetensi, program magang, fasilitas, dan layanan BBLSDM Komdigi Medan.",
  alternates: { canonical: "/layanan/faq" },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
