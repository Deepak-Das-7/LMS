import { NextResponse, type NextRequest } from "next/server";
import { handlers } from "@/lib/auth/auth";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";

export const { GET } = handlers;

export async function POST(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.endsWith("/callback/credentials")) {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`login:${ip}`, 25, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many sign-in attempts. Please wait a few minutes.",
          errors: [],
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }
  }
  return handlers.POST(request);
}
