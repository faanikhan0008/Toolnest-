
import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/admin-auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Login page ko public rehne dein
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // Session cookie check karein
  const token = request.cookies.get("toolnest_admin_session")?.value;

  const isValid = await verifyAdminSession(token);

  if (!isValid) {
    const loginUrl = new URL("/admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
