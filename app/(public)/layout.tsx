import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SessionProvider } from "next-auth/react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import NextTopLoader from "nextjs-toploader";
import { siteConfig } from "@/config/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1b3d",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "BBLSDM Komdigi Medan — Balai Besar Pengembangan SDM & Penelitian Komdigi",
    template: "%s — BBLSDM Komdigi Medan",
  },
  description: siteConfig.description,
  keywords: [
    "BBLSDM Komdigi Medan",
    "Komdigi Medan",
    "Digital Talent Scholarship",
    "DTS Medan",
    "Pelatihan Digital Sumatera",
    "Magang Komdigi Medan",
    "Sertifikasi TIK Medan",
    "Balai Besar Pengembangan SDM Komdigi",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: "Kementerian Komunikasi dan Digital RI",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "BBLSDM Komdigi Medan — Balai Besar Pengembangan SDM & Penelitian Komdigi",
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "BBLSDM Komdigi Medan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BBLSDM Komdigi Medan",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "GovernmentOrganization",
  name: siteConfig.name,
  alternateName: "Balai Besar Pelatihan SDM dan Penelitian Komunikasi dan Digital Medan",
  url: siteConfig.url,
  logo: `${siteConfig.url}${siteConfig.logo}`,
  description: siteConfig.description,
  email: siteConfig.contact.email,
  telephone: "+62-61-7367375",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Tombak No. 24, Sidorejo Hilir, Kec. Medan Tembung",
    addressLocality: "Medan",
    addressRegion: "Sumatera Utara",
    postalCode: "20222",
    addressCountry: "ID",
  },
  sameAs: [
    siteConfig.links.facebook,
    siteConfig.links.instagram,
    siteConfig.links.youtube,
    siteConfig.links.tiktok,
  ],
};

export default function PublicRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-text-dark bg-body">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0b1b3d] focus:text-white focus:text-sm focus:font-bold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
        >
          Lewati ke konten utama
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <NextTopLoader
          color="#0284c7"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #0284c7,0 0 5px #0284c7"
        />
        <SessionProvider refetchOnWindowFocus={false} refetchInterval={0}>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
        </SessionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
