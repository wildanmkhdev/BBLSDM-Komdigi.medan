import Link from "next/link";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs: Breadcrumb[];
  className?: string;
}

export default function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  className = "pt-28 pb-19 sm:pt-32 sm:pb-23",
}: PageHeaderProps) {
  return (
    <section className="relative bg-navy overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-accent/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-accent/5 rounded-full translate-y-1/2 -translate-x-1/4" />
      </div>

      <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm mb-4">
          {breadcrumbs.map((crumb, i) => {
            const isLast = i === breadcrumbs.length - 1;
            const hasValidLink = Boolean(crumb.href && crumb.href !== "#");
            return (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && (
                  <svg
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-white/50 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                )}
                {hasValidLink ? (
                  <Link
                    href={crumb.href!}
                    className="text-white/80 hover:text-sky-accent transition-colors duration-200 py-0.5"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={isLast ? "text-white font-medium" : "text-white/80"}
                  >
                    {crumb.label}
                  </span>
                )}
              </span>
            );
          })}
        </nav>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 text-base sm:text-lg text-white/85 max-w-2xl">{subtitle}</p>
        )}
      </div>

      {/* Bottom accent line */}
      <div className="h-1 bg-linear-to-r from-sky-accent via-gold to-sky-accent" />
    </section>
  );
}
