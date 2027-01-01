import { NextRequest, NextResponse } from "next/server";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth-cookie";

export function proxy(request: NextRequest) {
  if (request.cookies.has(ACCESS_TOKEN_COOKIE)) return NextResponse.next();
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/farmer/:path*",
    "/investor/:path*",
    "/landowner/:path*",
    "/projects/:path*",
    "/lands/:path*",
    "/farmers/:path*",
    "/reports/:path*",
    "/account/:path*",
  ],
};
