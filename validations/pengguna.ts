import { z } from "zod";

const userRoleEnum = z.enum(["SUPER_ADMIN", "ADMIN", "EDITOR", "AUTHOR", "USER", "PEGAWAI"]);
const userStatusEnum = z.enum(["ACTIVE", "INACTIVE", "SUSPENDED"]);

export const userCreateSchema = z.object({
  name: z.string().trim().min(3, "Nama minimal 3 karakter").max(255),
  email: z
    .string()
    .email("Format email tidak valid")
    .transform((value) => value.trim().toLowerCase()),
  password: z.string().min(8, "Password minimal 8 karakter").max(72),
  role: userRoleEnum,
  status: userStatusEnum,
});

export const userUpdateSchema = z.object({
  name: z.string().trim().min(3, "Nama minimal 3 karakter").max(255),
  email: z
    .string()
    .email("Format email tidak valid")
    .transform((value) => value.trim().toLowerCase()),
  password: z.string().min(8, "Password minimal 8 karakter").max(72).optional().or(z.literal("")),
  role: userRoleEnum,
  status: userStatusEnum,
});

export type UserCreateInput = z.infer<typeof userCreateSchema>;
export type UserUpdateInput = z.infer<typeof userUpdateSchema>;
