import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Publikasi LAKIP",
  description:
    "Arsip Laporan Akuntabilitas Kinerja Instansi Pemerintah (LAKIP) BBLSDM Komdigi Medan sebagai wujud transparansi kinerja.",
  alternates: { canonical: "/publikasi/lakip" },
};

export default function LakipLayout({ children }: { children: React.ReactNode }) {
  return children;
}
