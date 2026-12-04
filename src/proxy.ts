import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/lib/auth/auth";
import { STAFF_ROLES, ROLES } from "@/constants/roles";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isTeacherRoute = pathname.startsWith("/teacher");
  const isStudentRoute = pathname.startsWith("/student");
  const isAuthPage = pathname === "/login" || pathname === "/register";

  if (!isTeacherRoute && !isStudentRoute && !isAuthPage) {
    return NextResponse.next();
  }

  const session = await auth();
  const user = session?.user;

  if (isAuthPage && user?.role) {
    const target = STAFF_ROLES.includes(user.role)
      ? "/teacher/dashboard"
      : "/student/dashboard";
    return NextResponse.redirect(new URL(target, request.url));
  }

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

  return NextResponse.next();
}

export const config = {
  matcher: ["/teacher/:path*", "/student/:path*", "/login", "/register"],
};
