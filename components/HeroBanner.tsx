"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

interface BannerWithImage {
  id: string;
  accentBadge: string;
  title: string;
  subtitle: string;
  image: {
    publicUrl: string;
  } | null;
  ctaText: string;
  ctaLink: string;
}

interface PopularNewsItem {
  id: string;
  title: string;
  slug: string;
  viewCount: number;
  publishedAt: Date | null;
  thumbnail?: { publicUrl: string } | null;
  kategori?: { name: string } | null;
}

export default function HeroBanner({ 
  initialSlides = [],
  popularNewsList = []
}: { 
  initialSlides?: BannerWithImage[];
  popularNewsList?: PopularNewsItem[];
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState<number[]>([0]);

  const defaultSlides = [
    {
      accentBadge: "SIARAN PERS",
      title: "Kemkomdigi Hormati Putusan MK, Siap Kaji Aturan Sisa Kuota Internet",
      subtitle: "Kementerian Komunikasi dan Digital menyambut baik putusan Mahkamah Konstitusi serta berkomitmen mengkaji regulasi sisa kuota data internet.",
      image: "/kunker-nezar/kunker-nezar-1.jpeg",
      ctaText: "Baca Selengkapnya",
      ctaLink: "/informasi/berita",
    },
    {
      accentBadge: "KUNJUNGAN KERJA",
      title: "Kunjungan Kerja Wamenkomdigi Nezar Patria ke BBLSDM Medan",
      subtitle: "Wakil Menteri Komunikasi dan Digital dorong percepatan talenta digital nasional di BBLSDM Komdigi Medan, Sumatera Utara.",
      image: "/kunker-nezar/kunker-nezar-2.jpeg",
      ctaText: "Baca Selengkapnya",
      ctaLink: "/informasi/berita",
    },
    {
      accentBadge: "PROGRAM UTAMA",
      title: "Perluasan Program Pelatihan Digital Talent Scholarship (DTS) 2026",
      subtitle: "BBLSDM Komdigi Medan menyiapkan kuota pelatihan dan sertifikasi gratis bagi masyarakat di 8 provinsi wilayah kerja.",
      image: "/kunker-nezar/kunker-nezar-3.jpeg",
      ctaText: "Baca Selengkapnya",
      ctaLink: "/layanan/pelatihan",
    }
  ];

  const slides = initialSlides.length > 0 
    ? initialSlides.map(s => ({
        accentBadge: s.accentBadge,
        title: s.title,
        subtitle: s.subtitle,
        image: s.image?.publicUrl || "/kunker-nezar/kunker-nezar-1.jpeg",
        ctaText: s.ctaText,
        ctaLink: s.ctaLink,
      }))
    : defaultSlides;

  // Jaga agar index tidak melebihi jumlah slide saat data banner berubah.
  const activeSlideIndex = slides.length
    ? Math.min(currentSlide, slides.length - 1)
    : 0;
  const activeSlide = slides[activeSlideIndex];

  // Auto play slides (menghormati preferensi reduced-motion user)
  useEffect(() => {
    if (slides.length <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % slides.length;
        setLoadedSlides((loaded) => (loaded.includes(next) ? loaded : [...loaded, next]));
        return next;
      });
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setLoadedSlides((loaded) => (loaded.includes(index) ? loaded : [...loaded, index]));
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    const next = (activeSlideIndex + 1) % slides.length;
    goToSlide(next);
  };

  const prevSlide = () => {
    const prev = (activeSlideIndex - 1 + slides.length) % slides.length;
    goToSlide(prev);
  };

  const defaultPopularNews = [
    {
      category: "Siaran Pers",
      categoryColor: "text-amber-300",
      title: "Komdigi Tegaskan Kewajiban Penyedia Layanan Internet",
      time: "sebulan lalu",
      image: "/kunker-nezar/kunker-nezar-1.jpeg",
      href: "/informasi/berita",
    },
    {
      category: "Siaran Pers",
      categoryColor: "text-amber-300",
      title: "Permintaan Masukan Publik Terhadap Peraturan Menteri",
      time: "sebulan lalu",
      image: "/kunker-nezar/kunker-nezar-2.jpeg",
      href: "/informasi/berita",
    },
    {
      category: "Siaran Pers",
      categoryColor: "text-amber-300",
      title: "Dukung Pembelajaran di 178 Sekolah Wilayah 3T",
      time: "sebulan lalu",
      image: "/kunker-nezar/kunker-nezar-3.jpeg",
      href: "/informasi/berita",
    },
    {
      category: "Klarifikasi Hoaks",
      categoryColor: "text-rose-300",
      title: "[HOAKS] Sensus Ekonomi 2026 Melalui Link Terlarang",
      time: "sebulan lalu",
      image: "/logo%20komdigi.png",
      href: "/informasi/berita",
    },
  ];

  const popularNews = popularNewsList.length > 0
    ? popularNewsList.map(n => ({
        category: n.kategori?.name || "Berita",
        categoryColor: "text-sky-300",
        title: n.title,
        time: n.publishedAt ? new Date(n.publishedAt).toLocaleDateString("id-ID") : "Baru saja",
        image: n.thumbnail?.publicUrl || "/logo%20komdigi.png",
        href: `/informasi/berita`,
      }))
    : defaultPopularNews;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Sorotan Utama BBLSDM Komdigi Medan"
      className="relative w-full min-h-screen flex flex-col justify-between bg-slate-950 font-sans overflow-hidden"
    >
      
      {/* Sliding Background Images — hanya render slide yang sudah aktif agar tidak berebut bandwidth LCP */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, idx) => {
          const shouldRender = idx === activeSlideIndex || loadedSlides.includes(idx);
          if (!shouldRender) return null;
          return (
            <div
              key={idx}
              aria-hidden={idx !== activeSlideIndex}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === activeSlideIndex ? "opacity-90" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                preload={idx === 0}
                fetchPriority={idx === 0 ? "high" : "low"}
                loading={idx === 0 ? "eager" : "lazy"}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          );
        })}
      </div>

      {/* Dark overlay gradients for text readability */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-slate-950/75 via-slate-950/35 to-slate-950/20 pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-slate-950/70 via-slate-950/25 to-transparent pointer-events-none" />

      {/* Main Content Area */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 flex-grow flex items-center pt-28 pb-8">
        <div className="w-full">
          <div className="max-w-3xl space-y-4">
            
            {/* Category Badge */}
            <div>
              <span className="inline-block px-3 py-1 bg-[#c2410c] text-white text-xs font-bold uppercase rounded-md tracking-wider shadow-md">
                {activeSlide.accentBadge}
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight drop-shadow-lg transition-all duration-300">
              {activeSlide.title}
            </h1>
            
            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-slate-100 font-medium leading-relaxed max-w-2xl drop-shadow">
              {activeSlide.subtitle}
            </p>
            
            {/* CTA Link with Arrow Icon inside Circle */}
            <div className="pt-2">
              <Link
                href={activeSlide.ctaLink}
                className="inline-flex items-center gap-3 py-1.5 text-white hover:text-sky-300 transition-colors group"
              >
                <span className="flex items-center justify-center w-9 h-9 rounded-full border border-white/80 group-hover:border-sky-300 group-hover:bg-white/10 transition-all shrink-0">
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4 text-white group-hover:text-sky-300 transition-colors"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </span>
                <span className="text-sm font-semibold tracking-wide">
                  {activeSlide.ctaText}
                </span>
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* Navigation Indicators (Dots) on Right — area klik nyaman ≥ 28px */}
      <div className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col gap-1">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => goToSlide(idx)}
            aria-label={`Ke slide ${idx + 1}`}
            aria-current={idx === activeSlideIndex ? "true" : undefined}
            className="p-2 flex items-center justify-center cursor-pointer"
          >
            <span
              className={`block w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                idx === activeSlideIndex ? "bg-white scale-125 ring-2 ring-white/50" : "bg-white/50 hover:bg-white/80"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Seamless "Berita Populer" section inside banner */}
      <div className="relative w-full z-20 pb-10 pt-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-white tracking-wide">
              Berita populer
            </h2>
            
            {/* Slide arrows */}
            <div className="flex gap-2">
              <button 
                type="button"
                onClick={prevSlide}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors border border-white/20 cursor-pointer"
                aria-label="Slide sebelumnya"
              >
                <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                type="button"
                onClick={nextSlide}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors border border-white/20 cursor-pointer"
                aria-label="Slide berikutnya"
              >
                <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {popularNews.map((news, idx) => (
              <Link
                key={idx}
                href={news.href}
                className="group flex items-start gap-3 p-2.5 rounded-lg bg-slate-950/50 backdrop-blur-[2px] hover:bg-slate-950/70 transition-all duration-300"
              >
                {/* News Thumbnail Image */}
                <div className="relative w-20 sm:w-24 h-14 shrink-0 rounded overflow-hidden bg-slate-800">
                  <Image
                    src={news.image}
                    alt={news.title}
                    fill
                    sizes="96px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                {/* News Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-semibold text-white group-hover:text-sky-300 transition-colors line-clamp-2 leading-snug mb-1">
                    {news.title}
                  </h3>
                  
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-200">
                    <span className={`font-semibold ${news.categoryColor}`}>
                      {news.category}
                    </span>
                    <span aria-hidden="true">•</span>
                    <span className="text-slate-200">{news.time}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

