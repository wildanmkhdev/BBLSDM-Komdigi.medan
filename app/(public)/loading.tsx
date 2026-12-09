export default function PublicLoading() {
  return (
    <div
      className="min-h-[70vh] bg-white pt-28 pb-16 px-4 sm:px-6 lg:px-8"
      role="status"
      aria-label="Memuat halaman"
    >
      <div className="mx-auto max-w-7xl space-y-8 animate-pulse">
        <div className="h-10 w-2/3 max-w-md rounded-xl bg-slate-200" />
        <div className="h-4 w-full max-w-xl rounded bg-slate-100" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-slate-200 p-4 space-y-4 bg-white"
            >
              <div className="aspect-[16/9] w-full rounded-lg bg-slate-200" />
              <div className="h-4 w-3/4 rounded bg-slate-200" />
              <div className="h-3 w-full rounded bg-slate-100" />
              <div className="h-3 w-2/3 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Memuat konten halaman...</span>
    </div>
  );
}
