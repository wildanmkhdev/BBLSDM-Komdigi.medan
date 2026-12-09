"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import PageHeader from "@/app/components/PageHeader";

export interface BeritaItem {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  snippet: string;
  content: string;
  author: string;
}

interface BeritaListProps {
  initialBerita: BeritaItem[];
}

export default function BeritaList({ initialBerita }: BeritaListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [activeModalItem, setActiveModalItem] = useState<BeritaItem | null>(null);

  useEffect(() => {
    if (!activeModalItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModalItem(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeModalItem]);

  const filteredBerita = useMemo(() => {
    return initialBerita.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.snippet.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [initialBerita, searchQuery, selectedCategory]);

  return (
    <div className="bg-white">
      <PageHeader
        title="Berita & Artikel Terkini"
        subtitle="Informasi liputan kegiatan resmi, kemitraan strategis, dan perkembangan program akselerasi SDM digital oleh BBLSDM Komdigi Medan."
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Informasi", href: "#" },
          { label: "Berita" },
        ]}
      />

      {/* Content Section */}
      <section className="py-12 bg-slate-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Search & Filter Bar */}
          <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="relative w-full md:w-96">
              <label htmlFor="berita-search" className="sr-only">Cari berita</label>
              <input
                id="berita-search"
                type="search"
                placeholder="Cari berita..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284c7] focus:border-transparent bg-slate-50 text-slate-800"
              />
              <svg
                aria-hidden="true"
                className="absolute left-3.5 top-3 h-4 w-4 text-slate-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto shrink-0 justify-end">
              <label htmlFor="berita-category" className="text-xs font-bold text-slate-600 uppercase">Kategori:</label>
              <select
                id="berita-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 text-xs sm:text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0284c7]"
              >
                <option value="Semua">Semua Kategori</option>
                <option value="Kunjungan Kerja">Kunjungan Kerja</option>
                <option value="Kegiatan UPT">Kegiatan UPT</option>
                <option value="Rapat Koordinasi">Rapat Koordinasi</option>
                <option value="Pengumuman">Pengumuman</option>
                <option value="Pelatihan &amp; UMKM">Pelatihan &amp; UMKM</option>
              </select>
            </div>
          </div>

          {/* News Grid */}
          {filteredBerita.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredBerita.map((item) => (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveModalItem(item)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveModalItem(item);
                    }
                  }}
                  className="group relative cursor-pointer bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative h-48 bg-slate-100 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#0b1b3d]/40 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-3 right-3 z-10">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/90 text-[#0284c7] backdrop-blur-sm shadow-sm border border-slate-100">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2.5 grow flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
                        <span>{item.date}</span>
                        <span className="text-slate-600 font-semibold truncate max-w-30">{item.author}</span>
                      </div>

                      <h2 className="text-[15px] font-bold text-[#0b1b3d] line-clamp-2 leading-snug group-hover:text-[#0284c7] transition-colors duration-200">
                        {item.title}
                      </h2>

                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                        {item.snippet}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-slate-100/80 text-xs font-bold text-[#0369a1] flex items-center justify-between group-hover:text-[#0b1b3d] transition-colors">
                    <span>Baca Selengkapnya</span>
                    <span aria-hidden="true" className="transform group-hover:translate-x-1 transition-transform duration-200">→</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-xl border border-slate-200 shadow-sm">
              <h2 className="text-sm font-bold text-slate-800">Berita Tidak Ditemukan</h2>
              <p className="text-xs text-slate-600 mt-1">Coba gunakan kueri atau filter lain.</p>
            </div>
          )}
        </div>
      </section>

      {/* Modal Detail View */}
      {activeModalItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="berita-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-flex items-center rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-[#0369a1] uppercase border border-sky-100">
                  {activeModalItem.category}
                </span>
                <h2 id="berita-modal-title" className="text-xl font-extrabold text-[#0b1b3d] leading-tight">
                  {activeModalItem.title}
                </h2>
                <p className="text-xs text-slate-600 font-semibold">
                  Oleh: {activeModalItem.author} | {activeModalItem.date}
                </p>
              </div>

              <button
                type="button"
                aria-label="Tutup artikel"
                onClick={() => setActiveModalItem(null)}
                className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center font-bold text-sm shrink-0 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="relative w-full h-64 sm:h-72 rounded-xl overflow-hidden bg-slate-100 border border-slate-100 shadow-inner">
              <Image
                src={activeModalItem.image}
                alt={activeModalItem.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>

            <hr className="border-slate-100" />

            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-4">
              <p>{activeModalItem.content}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 text-right">
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="px-5 py-2.5 text-xs font-bold text-white bg-[#0b1b3d] rounded-lg hover:bg-[#0284c7] transition-colors shadow-sm cursor-pointer"
              >
                Tutup Artikel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
