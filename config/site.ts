export const siteConfig = {
  name: "BBLSDM Komdigi Medan",
  shortName: "BBLSDM Medan",
  description:
    "Website resmi Balai Besar Pengembangan Sumber Daya Manusia dan Penelitian Komunikasi dan Informatika (BBLSDM Komdigi) Medan — layanan pelatihan, sertifikasi, magang, riset, dan informasi talenta digital wilayah Sumatera.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://bblsdm-komdigi-medan-mz95.vercel.app",
  ogImage: "/kunker-nezar/kunker-nezar-1.jpeg",
  logo: "/logo%20komdigi.png",
  contact: {
    address:
      "Jl. Tombak No. 24, Sidorejo Hilir, Kec. Medan Tembung, Kota Medan, Sumatera Utara 20222",
    phone: "(061) 7367375",
    email: "bblsdm.medan@komdigi.go.id",
  },
  links: {
    facebook: "https://www.facebook.com/balaibesarmedan",
    instagram: "https://www.instagram.com/balaibesarmedan",
    youtube: "https://www.youtube.com/@bblsdm_komdigimedan",
    x: "https://x.com/kemkomdigi",
    tiktok: "https://www.tiktok.com/@balaibesarmedan",
  },
};

export type SiteConfig = typeof siteConfig;
