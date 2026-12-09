import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-white px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full text-center space-y-6">
        <p className="text-xs font-extrabold tracking-widest uppercase text-[#0369a1]">
          Galat 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0b1b3d] tracking-tight">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan. Silakan kembali ke beranda untuk melanjutkan.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0284c7] hover:bg-[#0b1b3d] text-white text-sm font-bold transition-colors shadow-sm"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/layanan/pelatihan"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold transition-colors"
          >
            Lihat Layanan Pelatihan
          </Link>
        </div>
      </div>
    </section>
  );
}
