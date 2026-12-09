import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar Staf & Hierarki Jabatan",
  description:
    "Direktori pejabat, staf, dan rincian tugas fungsi unit kerja di BBLSDM Komdigi Medan.",
  alternates: { canonical: "/staf" },
};

export default function StafLayout({ children }: { children: React.ReactNode }) {
  return children;
}
