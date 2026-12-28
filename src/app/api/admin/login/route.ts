import { NextResponse } from "next/server";
import { SignJWT } from "jose";

export async function POST(request: Request) {
  const { email, password } = await request.json();
  if (!process.env.ADMIN_PASSWORD || !process.env.ADMIN_EMAIL) {
    return NextResponse.json({ error: "Acceso administrativo no configurado. Revisa las variables ADMIN_EMAIL y ADMIN_PASSWORD." }, { status: 503 });
  }
  if (email?.toLowerCase() !== process.env.ADMIN_EMAIL.toLowerCase()) {
    return NextResponse.json({ error: "Credenciales incorrectas." }, { status: 401 });
  }
  const valid = password === process.env.ADMIN_PASSWORD;
  if (!valid) return NextResponse.json({ error: "Credenciales incorrectas." }, { status: 401 });

  const secret = new TextEncoder().encode(process.env.AUTH_SECRET ?? "ruta-online-development-secret");
  const token = await new SignJWT({ role: "owner" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret);

  const response = NextResponse.json({ ok: true });
  response.cookies.set("ruta_admin_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 28800,
  });
  return response;
}
