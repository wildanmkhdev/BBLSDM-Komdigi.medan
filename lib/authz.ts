import { auth } from "@/auth";
import type { UserRole } from "@prisma/client";

/**
 * Peran yang boleh mengakses area admin (read-only untuk PEGAWAI).
 * USER (pendaftar magang) tidak termasuk.
 */
export const STAFF_ROLES = [
  "SUPER_ADMIN",
  "ADMIN",
  "EDITOR",
  "AUTHOR",
  "PEGAWAI",
] as const satisfies readonly UserRole[];

/**
 * Peran yang boleh menulis/mengubah konten.
 * PEGAWAI bersifat read-only.
 */
export const CONTENT_WRITER_ROLES = [
  "SUPER_ADMIN",
  "ADMIN",
  "EDITOR",
  "AUTHOR",
] as const satisfies readonly UserRole[];

export type ActionDenied = {
  success: false;
  error: string;
};

const STAFF_ROLE_SET = new Set<UserRole>(STAFF_ROLES);
const WRITER_ROLE_SET = new Set<UserRole>(CONTENT_WRITER_ROLES);

export async function getCurrentUser() {
  const session = await auth();
  return session?.user ?? null;
}

export async function authorizeStaff(): Promise<ActionDenied | null> {
  const user = await getCurrentUser();

  if (
    !user?.id ||
    user.status !== "ACTIVE" ||
    !user.role ||
    !STAFF_ROLE_SET.has(user.role)
  ) {
    return { success: false, error: "Akses ditolak: Anda tidak memiliki izin." };
  }

  return null;
}

export async function authorizeWriter(): Promise<ActionDenied | null> {
  const user = await getCurrentUser();

  if (
    !user?.id ||
    user.status !== "ACTIVE" ||
    !user.role ||
    !WRITER_ROLE_SET.has(user.role)
  ) {
    return {
      success: false,
      error: "Akses ditolak: hanya admin/editor yang dapat mengubah data.",
    };
  }

  return null;
}

export async function authorizeSuperAdmin(): Promise<ActionDenied | null> {
  const user = await getCurrentUser();

  if (!user?.id || user.status !== "ACTIVE" || user.role !== "SUPER_ADMIN") {
    return {
      success: false,
      error: "Akses ditolak: hanya Super Admin yang diperbolehkan.",
    };
  }

  return null;
}

/** Untuk read action yang mengembalikan data non-action, lempar error jika tidak berhak. */
export async function assertStaff(): Promise<void> {
  const denied = await authorizeStaff();
  if (denied) throw new Error("UNAUTHORIZED");
}

export async function assertWriter(): Promise<void> {
  const denied = await authorizeWriter();
  if (denied) throw new Error("UNAUTHORIZED");
}

export async function assertSuperAdmin(): Promise<void> {
  const denied = await authorizeSuperAdmin();
  if (denied) throw new Error("UNAUTHORIZED");
}