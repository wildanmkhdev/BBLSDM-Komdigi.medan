import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wilayah Kerja",
  description:
    "Peta interaktif dan direktori 8 provinsi wilayah kerja BBLSDM Komdigi Medan di Regional Sumatera beserta alamat dan tautan resmi.",
  alternates: { canonical: "/profil/wilayah-kerja" },
};

export default function WilayahKerjaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
