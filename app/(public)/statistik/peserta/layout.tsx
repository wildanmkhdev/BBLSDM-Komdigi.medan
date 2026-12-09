import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Statistik Peserta Pelatihan",
  description:
    "Statistik sebaran dan jumlah peserta program pelatihan dan sertifikasi SDM digital di BBLSDM Komdigi Medan.",
  alternates: { canonical: "/statistik/peserta" },
};

export default function PesertaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
