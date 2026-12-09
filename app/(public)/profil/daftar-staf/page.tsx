import type { Metadata } from "next";
import DaftarStafPage from "@/app/(public)/staf/page";

export const metadata: Metadata = {
  title: "Daftar Staf & Hierarki Jabatan",
  description:
    "Direktori pejabat, staf, dan rincian tugas fungsi unit kerja di BBLSDM Komdigi Medan.",
  alternates: { canonical: "/staf" },
};

export default DaftarStafPage;
