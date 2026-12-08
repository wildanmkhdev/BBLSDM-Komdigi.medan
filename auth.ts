import NextAuth, { CredentialsSignin } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from "./lib/prisma";
import { authConfig } from "./auth.config";
import Credentials from "next-auth/providers/credentials";
import { headers } from "next/headers";
import { z } from "zod";
import bcrypt from "bcryptjs";

class AccountLockedError extends CredentialsSignin {
  code = "ACCOUNT_LOCKED";
}

class AccountInactiveError extends CredentialsSignin {
  code = "ACCOUNT_INACTIVE";
}

async function getRequestIp(): Promise<string | null> {
  try {
    const headerList = await headers();
    const forwarded = headerList.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0]?.trim() || null;
    return headerList.get("x-real-ip");
  } catch {
    return null;
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({
            email: z.string().email().transform((value) => value.trim().toLowerCase()),
            password: z.string().min(6),
          })
          .safeParse(credentials);

        if (!parsedCredentials.success) return null;

        const { email, password } = parsedCredentials.data;

        // Query database via Prisma singleton
        const user = await prisma.user.findFirst({
          where: { email: { equals: email, mode: "insensitive" } },
        });

        if (!user) return null;

        // Akun non-aktif tidak boleh login sama sekali.
        if (user.status !== "ACTIVE") {
          throw new AccountInactiveError();
        }

        // Check lock status
        if (user.lockedUntil && new Date(user.lockedUntil) > new Date()) {
          throw new AccountLockedError();
        }

        const passwordsMatch = await bcrypt.compare(password, user.passwordHash);

        if (passwordsMatch) {
          const ipAddress = await getRequestIp();

          // Reset failed attempts count dan catat aktivitas login.
          await prisma.user.update({
            where: { id: user.id },
            data: {
              failedLoginCount: 0,
              lockedUntil: null,
              lastLoginAt: new Date(),
              lastLoginIp: ipAddress,
            },
          });

          return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.status,
          };
        }

        // Increment failed attempts and trigger lockout if limit reached
        const newFailCount = user.failedLoginCount + 1;
        const shouldLock = newFailCount >= 5;

        await prisma.user.update({
          where: { id: user.id },
          data: {
            failedLoginCount: newFailCount,
            lockedUntil: shouldLock
              ? new Date(Date.now() + 15 * 60 * 1000)
              : null,
          },
        });

        return null;
      },
    }),
  ],
});
