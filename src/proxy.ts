import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/admin/login" || request.nextUrl.pathname === "/api/admin/login") return NextResponse.next();
  const isProtected = request.nextUrl.pathname.startsWith("/admin") || request.nextUrl.pathname.startsWith("/api/admin");
  if (isProtected) {
  const token = request.cookies.get("ruta_admin_session")?.value;
  if (!token) return NextResponse.redirect(new URL("/admin/login", request.url));
  try {
    const secret = new TextEncoder().encode(process.env.AUTH_SECRET ?? "ruta-online-development-secret");
    await jwtVerify(token, secret);
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  }

  if (request.nextUrl.pathname === "/cuenta") {
    const token = request.cookies.get("ruta_customer_session")?.value;
    if (!token) return NextResponse.redirect(new URL("/ingresar", request.url));
    try {
      const secret = new TextEncoder().encode(process.env.AUTH_SECRET ?? "ruta-online-development-secret");
      await jwtVerify(token, secret);
      return NextResponse.next();
    } catch {
      return NextResponse.redirect(new URL("/ingresar", request.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*", "/cuenta"],
};
