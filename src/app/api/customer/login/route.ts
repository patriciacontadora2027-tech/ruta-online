import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({ email: z.string().email(), password: z.string().min(1) });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Ingresa un correo y contrasena validos." }, { status: 400 });
  const customer = await prisma.customer.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!customer?.passwordHash || !(await bcrypt.compare(parsed.data.password, customer.passwordHash))) {
    return NextResponse.json({ error: "Correo o contrasena incorrectos." }, { status: 401 });
  }
  const secret = new TextEncoder().encode(process.env.AUTH_SECRET ?? "ruta-online-development-secret");
  const token = await new SignJWT({ customerId: customer.id, role: "customer" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret);
  const response = NextResponse.json({ ok: true });
  response.cookies.set("ruta_customer_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 2592000,
  });
  return response;
}
