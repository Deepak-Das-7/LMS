import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/lib/auth/auth";
import {
  ORG_SLUG_COOKIE,
  ORG_SLUG_HEADER,
  ROLES,
  STAFF_ROLES,
} from "@/constants/roles";

export async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  const requestHeaders = new Headers(request.headers);
  let orgSlugOverride: string | null = null;

  // Support /org/[orgSlug] path prefix or ?org= query parameter to pin public/auth tenant context
  const orgPathMatch = pathname.match(/^\/org\/([a-z0-9-]+)(?:\/(.*))?$/i);
  if (orgPathMatch) {
    orgSlugOverride = orgPathMatch[1].toLowerCase();
  } else {
    const queryOrg = searchParams.get("org")?.trim().toLowerCase();
    if (queryOrg && /^[a-z0-9-]+$/.test(queryOrg)) {
      orgSlugOverride = queryOrg;
    }
  }

  if (orgSlugOverride) {
    requestHeaders.set(ORG_SLUG_HEADER, orgSlugOverride);
  }

  const isTeacherRoute = pathname.startsWith("/teacher");
  const isStudentRoute = pathname.startsWith("/student");
  const isAuthPage = pathname === "/login" || pathname === "/register";

  if (!isTeacherRoute && !isStudentRoute && !isAuthPage) {
    const response = NextResponse.next({
      request: { headers: requestHeaders },
    });
    if (orgSlugOverride) {
      response.cookies.set(ORG_SLUG_COOKIE, orgSlugOverride, {
        path: "/",
        sameSite: "lax",
        httpOnly: false,
      });
    }
    return response;
  }

  // Note: /login and /register verify active DB user + org in their Server Components
  // instead of redirecting purely from an Edge JWT cookie, preventing stale-cookie loops.
  if (isAuthPage) {
    const response = NextResponse.next({
      request: { headers: requestHeaders },
    });
    if (orgSlugOverride) {
      response.cookies.set(ORG_SLUG_COOKIE, orgSlugOverride, {
        path: "/",
        sameSite: "lax",
        httpOnly: false,
      });
    }
    return response;
  }

  const session = await auth();
  const user = session?.user;

  if (isTeacherRoute) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (!STAFF_ROLES.includes(user.role)) {
      return NextResponse.redirect(new URL("/student/dashboard", request.url));
    }
  }

  if (isStudentRoute) {
    if (!user) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (user.role !== ROLES.STUDENT) {
      return NextResponse.redirect(new URL("/teacher/dashboard", request.url));
    }
  }

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  if (orgSlugOverride) {
    response.cookies.set(ORG_SLUG_COOKIE, orgSlugOverride, {
      path: "/",
      sameSite: "lax",
      httpOnly: false,
    });
  }
  return response;
}

export const config = {
  matcher: [
    "/teacher/:path*",
    "/student/:path*",
    "/login",
    "/register",
    "/courses",
    "/blog",
    "/blog/:path*",
    "/updates",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/accessibility",
    "/org/:path*",
    "/",
  ],
};
