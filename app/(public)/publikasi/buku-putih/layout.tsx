import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Publikasi Buku Putih",
  description:
    "Koleksi Buku Putih dan rekomendasi kebijakan strategis pengembangan SDM digital dari BBLSDM Komdigi Medan.",
  alternates: { canonical: "/publikasi/buku-putih" },
};

export default function BukuPutihLayout({ children }: { children: React.ReactNode }) {
  return children;
}
