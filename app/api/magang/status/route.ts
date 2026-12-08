import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";

/**
 * GET /api/magang/status
 * Mengecek status pendaftaran magang milik akun yang sedang login.
 * Parameter `email` hanya boleh berisi email akun tersebut.
 */
export async function GET(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, error: "Silakan masuk terlebih dahulu." },
        { status: 401 }
      );
    }

    const sessionEmail = session.user.email.trim().toLowerCase();
    const { searchParams } = new URL(request.url);
    const requestedEmail = searchParams.get("email");

    if (requestedEmail && requestedEmail.trim().toLowerCase() !== sessionEmail) {
      return NextResponse.json(
        {
          success: false,
          error: "Anda hanya dapat melihat status pendaftaran milik akun sendiri.",
        },
        { status: 403 }
      );
    }

    const application = await prisma.pendaftaranMagang.findFirst({
      where: { email: { equals: sessionEmail, mode: "insensitive" } },
      orderBy: { createdAt: "desc" },
      include: {
        proposal: {
          select: {
            id: true,
            originalName: true,
            publicUrl: true,
          },
        },
        suratBalasan: {
          select: {
            id: true,
            originalName: true,
            publicUrl: true,
          },
        },
      },
    });

    if (!application) {
      return NextResponse.json(
        { success: false, error: "Pendaftaran untuk akun ini tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        id: application.id,
        fullName: application.fullName,
        email: application.email,
        institution: application.institution,
        major: application.major,
        currentStep: application.currentStep,
        status: application.status,
        rejectionReason: application.rejectionReason,
        periodStart: application.periodStart,
        periodEnd: application.periodEnd,
        proposal: application.proposal,
        suratBalasan: application.suratBalasan,
        createdAt: application.createdAt,
        updatedAt: application.updatedAt,
      },
    });
  } catch (error) {
    console.error("GET /api/magang/status error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal mengambil status pendaftaran" },
      { status: 500 }
    );
  }
}