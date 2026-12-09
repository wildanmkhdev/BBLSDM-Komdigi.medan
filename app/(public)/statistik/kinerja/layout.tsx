import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Statistik Kinerja",
  description:
    "Data indikator kinerja utama, realisasi target, dan infografis capaian program BBLSDM Komdigi Medan.",
  alternates: { canonical: "/statistik/kinerja" },
};

export default function KinerjaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
