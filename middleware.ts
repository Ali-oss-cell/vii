import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "admin_session";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Protect /admin/dashboard and any nested admin dashboard routes
  if (pathname.startsWith("/admin/dashboard") || pathname.match(/^\/admin\/(?!login$)[^/]+/)) {
    const token = request.cookies.get(COOKIE_NAME)?.value;
    const secret = process.env.ADMIN_SECRET;
    if (!secret || token !== secret) {
      const login = new URL("/admin", request.url);
      return NextResponse.redirect(login);
    }
  }

  // If logged in and visiting /admin (login page), redirect to dashboard
  if (pathname === "/admin" || pathname === "/admin/") {
    const token = request.cookies.get(COOKIE_NAME)?.value;
    const secret = process.env.ADMIN_SECRET;
    if (secret && token === secret) {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
