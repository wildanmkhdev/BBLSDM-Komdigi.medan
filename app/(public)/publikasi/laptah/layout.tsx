import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Laporan Tahunan (LAPTAH)",
  description:
    "Arsip dokumen Laporan Tahunan (LAPTAH) pelaksanaan program kerja dan capaian strategis BBLSDM Komdigi Medan.",
  alternates: { canonical: "/publikasi/laptah" },
};

export default function LaptahLayout({ children }: { children: React.ReactNode }) {
  return children;
}
