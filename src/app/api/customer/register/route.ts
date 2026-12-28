import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  phone: z.string().optional(),
  password: z.string().min(8),
  consent: z.literal(true),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Completa los datos y usa una contrasena de al menos 8 caracteres." }, { status: 400 });
  const data = parsed.data;
  const email = data.email.toLowerCase();
  if (await prisma.customer.findUnique({ where: { email } })) {
    return NextResponse.json({ error: "Ya existe una cuenta con este correo." }, { status: 409 });
  }
  const passwordHash = await bcrypt.hash(data.password, 12);
  const customer = await prisma.customer.create({
    data: { name: data.name, email, phone: data.phone, passwordHash, isDemo: false },
  });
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
