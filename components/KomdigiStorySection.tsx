import Link from "next/link";
import Image from "next/image";

export default function KomdigiStorySection() {
  return (
    <section className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column (5/12 cols): Story Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1">
              <p className="text-[11px] font-bold tracking-[0.2em] text-slate-600 uppercase">
                DOKUMENTASI HARI INI
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#0b1b3d] tracking-tight">
                Komdigi Dalam Lensa
              </h2>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-xl font-bold text-[#0b1b3d] leading-snug">
                Penandatanganan Komitmen Akselerasi Talenta Digital di BBLSDM Komdigi Medan
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                Momen Wakil Menteri Komunikasi dan Digital (Wamenkomdigi) Nezar Patria menandatangani prasasti komitmen kunjungan kerja di BBLSDM Komdigi Medan. Kunjungan ini menandai penguatan sinergi pengembangan SDM digital berkualitas di wilayah Sumatera Utara dan 8 provinsi wilayah kerja balai.
              </p>
            </div>

            <div className="pt-4">
              <Link
                href="/informasi/berita"
                className="inline-flex items-center gap-2.5 text-sm font-bold text-[#0b1b3d] hover:text-[#0284c7] transition-colors group"
              >
                <span>Lihat Dokumentasi Kunker</span>
                <span className="w-6 h-6 rounded-full bg-red-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-sm">
                  <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column (7/12 cols): Image Container */}
          <div className="lg:col-span-7 space-y-3">
            <div className="bg-slate-50 p-4 sm:p-6 rounded-2xl border border-slate-100 relative group">
              
              {/* Image Box */}
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden shadow-sm">
                <Image
                  src="/kunker-nezar/kunker-nezar-2.jpeg"
                  alt="Wamenkomdigi Nezar Patria saat berdialog dengan para pegawai Kantor Balai Besar Pelatihan Sumber Daya Manusia Komunikasi dan Digital (BBLSDM Komdigi) Medan di Tembung"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover group-hover:scale-103 transition-transform duration-500"
                />

                {/* Floating Download Button */}
                <a
                  href="/kunker-nezar/kunker-nezar-2.jpeg"
                  download="kunker-nezar-2.jpeg"
                  aria-label="Unduh foto dokumentasi"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0284c7] hover:bg-[#0b1b3d] text-white flex items-center justify-center shadow-lg transition-colors duration-200"
                >
                  <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                </a>
              </div>

              {/* Bottom Right Link (View Full Page) */}
              <div className="pt-3 flex justify-end">
                <Link
                  href="/informasi/galeri"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#0b1b3d] hover:text-[#0284c7] transition-colors group"
                >
                  <span>Lihat Foto Penuh</span>
                  <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-xs">
                    <svg aria-hidden="true" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </span>
                </Link>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
