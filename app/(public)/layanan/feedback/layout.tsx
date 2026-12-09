import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Feedback & Masukan Publik",
  description:
    "Berikan penilaian, saran, dan masukan Anda untuk peningkatan mutu layanan pelatihan dan publik BBLSDM Komdigi Medan.",
  alternates: { canonical: "/layanan/feedback" },
};

export default function FeedbackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
