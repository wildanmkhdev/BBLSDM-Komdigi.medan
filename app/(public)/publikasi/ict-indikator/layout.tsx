import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ICT Indikator & Survei",
  description:
    "Publikasi data ICT Indikator, indeks literasi digital, dan survei pemanfaatan TIK wilayah kerja BBLSDM Komdigi Medan.",
  alternates: { canonical: "/publikasi/ict-indikator" },
};

export default function IctIndikatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
