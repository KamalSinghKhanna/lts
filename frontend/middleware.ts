import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("accessToken")?.value || req.headers.get("Authorization")?.replace("Bearer ", "");

  const protectedRoutes = ["/dashboard", "/tasks", "/profile"];

  if (protectedRoutes.some((path) => req.nextUrl.pathname.startsWith(path)) && !token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/tasks/:path*", "/profile/:path*"],
};
