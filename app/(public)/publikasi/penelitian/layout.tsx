import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Publikasi Penelitian & Jurnal",
  description:
    "Hasil penelitian, kajian ilmiah, dan jurnal bidang komunikasi dan informatika yang diterbitkan BBLSDM Komdigi Medan.",
  alternates: { canonical: "/publikasi/penelitian" },
};

export default function PenelitianLayout({ children }: { children: React.ReactNode }) {
  return children;
}
