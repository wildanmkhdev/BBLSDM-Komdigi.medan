import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0b1b3d",
    lang: "id",
    icons: [
      {
        src: "/logo%20komdigi.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/logo%20komdigi.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
