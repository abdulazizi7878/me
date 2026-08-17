import { NextRequest, NextResponse } from "next/server";
import { createAdminToken } from "@/lib/admin-auth";
import { adminLoginRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const { success, remaining, reset } =
      await adminLoginRateLimit.limit(`admin-login:${ip}`);

    if (!success) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many login attempts. Try again later.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(
              Math.ceil((reset - Date.now()) / 1000)
            ),
            "X-RateLimit-Remaining": String(remaining),
          },
        }
      );
    }

    const body = await request.json();
    const password = body?.password;

    if (
      typeof password !== "string" ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid password",
        },
        { status: 401 }
      );
    }

    const token = await createAdminToken();

    const response = NextResponse.json({
      success: true,
    });

    response.cookies.set("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("POST /api/admin/login:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to process login.",
      },
      { status: 500 }
    );
  }
}