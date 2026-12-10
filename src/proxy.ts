/**
 * Optimistic admin gate: requests to /admin without a session cookie go
 * straight to the login page, and every admin response gets strict security
 * headers. The real session and role checks happen on the server in each
 * admin page and action (src/lib/auth.ts), so this is not the only line of defence.
 */
import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "amdg_admin";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLogin = pathname === "/admin/login";
  if (!isLogin && !request.cookies.has(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  const res = NextResponse.next();
  res.headers.set("X-Frame-Options", "DENY");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Referrer-Policy", "same-origin");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
