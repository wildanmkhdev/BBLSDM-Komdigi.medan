import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Sanitasi `callbackUrl` agar hanya mengarah ke path internal aplikasi.
 * Menerima path relatif ("/admin") maupun URL absolut (yang hanya diambil path-nya),
 * sehingga tidak bisa dipakai untuk open redirect ke domain lain.
 */
export function safeCallbackUrl(
  value: string | null | undefined,
  fallback = "/admin"
): string {
  if (!value) return fallback;

  const trimmed = value.trim();
  if (!trimmed) return fallback;

  // Path relatif: wajib diawali satu "/" dan bukan "//" (protocol-relative).
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  // URL absolut: buang origin/host, hanya pakai path internalnya.
  try {
    const parsed = new URL(trimmed);
    const path = `${parsed.pathname}${parsed.search}${parsed.hash}`;
    if (!path.startsWith("/") || path.startsWith("//")) return fallback;
    return path;
  } catch {
    return fallback;
  }
}