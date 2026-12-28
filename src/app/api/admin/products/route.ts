import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const productSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  price: z.number().int().positive(),
  compareAtPrice: z.number().int().positive().optional(),
  cost: z.number().int().nonnegative().optional(),
  stock: z.number().int().nonnegative(),
  imageUrl: z.string().url().optional(),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]),
});

export async function POST(request: Request) {
  const parsed = productSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Datos de producto invalidos." }, { status: 400 });
  const data = parsed.data;
  const slugBase = data.title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  let slug = slugBase;
  let suffix = 2;
  while (await prisma.product.findUnique({ where: { slug } })) slug = `${slugBase}-${suffix++}`;
  const product = await prisma.product.create({
    data: {
      title: data.title,
      slug,
      description: data.description,
      price: data.price,
      compareAtPrice: data.compareAtPrice ?? null,
      cost: data.cost ?? 0,
      stock: data.stock,
      status: data.status,
      isDemo: false,
      images: data.imageUrl ? { create: [{ url: data.imageUrl, alt: data.title }] } : undefined,
    },
  });
  return NextResponse.json({ id: product.id, slug: product.slug });
}
