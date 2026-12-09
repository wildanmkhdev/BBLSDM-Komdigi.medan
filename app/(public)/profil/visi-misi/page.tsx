import type { Metadata } from "next";
import VisiMisiContent from "./VisiMisiContent";

export const metadata: Metadata = {
  title: "Visi dan Misi",
  description:
    "Visi dan 4 pilar misi strategis BBLSDM Komdigi Medan dalam pengembangan talenta digital, riset kebijakan TIK, kemitraan pentahelix, dan tata kelola pemerintahan.",
  alternates: { canonical: "/profil/visi-misi" },
};

export default function VisiMisiPage() {
  return <VisiMisiContent />;
}
