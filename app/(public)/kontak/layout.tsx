import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kontak & Layanan Informasi",
  description:
    "Hubungi BBLSDM Komdigi Medan untuk informasi pelatihan DTS, pengajuan magang, riset, dan layanan publik resmi.",
  alternates: { canonical: "/kontak" },
};

export default function KontakLayout({ children }: { children: React.ReactNode }) {
  return children;
}
