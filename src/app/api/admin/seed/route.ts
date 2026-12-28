import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ProductStatus } from "@/generated/prisma/client";

export async function POST() {
  const existing = await prisma.product.count({ where: { isDemo: true } });
  if (existing > 0) {
    return NextResponse.json({ ok: true, seeded: false, message: "Los datos demostrativos ya existen." });
  }

  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "belleza" },
      update: {},
      create: { name: "Belleza", slug: "belleza", description: "Rutinas y cuidado personal", isDemo: true },
    }),
    prisma.category.upsert({
      where: { slug: "tecnologia" },
      update: {},
      create: { name: "Tecnologia", slug: "tecnologia", description: "Accesorios para el dia a dia", isDemo: true },
    }),
    prisma.category.upsert({
      where: { slug: "hogar" },
      update: {},
      create: { name: "Hogar", slug: "hogar", description: "Complementos para tu espacio", isDemo: true },
    }),
  ]);

  const products = [
    {
      title: "Set Facial Lumiere",
      slug: "set-facial-lumiere",
      description: "Set demostrativo de cuidado facial con limpieza, hidratacion y acabado luminoso.",
      price: 24990,
      compareAtPrice: 29990,
      cost: 14990,
      stock: 18,
      categoryId: categories[0].id,
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85",
    },
    {
      title: "Audifonos Urban Air",
      slug: "audifonos-urban-air",
      description: "Audifonos demostrativos con acabado compacto, conexion bluetooth y estuche de carga.",
      price: 39990,
      compareAtPrice: 46990,
      cost: 22000,
      stock: 9,
      categoryId: categories[1].id,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    },
    {
      title: "Lampara Atmosfera",
      slug: "lampara-atmosfera",
      description: "Lampara decorativa demostrativa con luz calida y silueta minimalista.",
      price: 31990,
      compareAtPrice: 35990,
      cost: 17990,
      stock: 12,
      categoryId: categories[2].id,
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: {
        title: product.title,
        slug: product.slug,
        description: product.description,
        shortDescription: "Producto demostrativo",
        status: ProductStatus.ACTIVE,
        isFeatured: true,
        isDemo: true,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        cost: product.cost,
        stock: product.stock,
        supplier: "Proveedor demostrativo",
        sku: `DEM-${product.slug.slice(0, 5).toUpperCase()}`,
        categoryId: product.categoryId,
        images: { create: [{ url: product.image, alt: product.title, position: 0 }] },
      },
    });
  }

  await prisma.coupon.upsert({
    where: { code: "BIENVENIDA10" },
    update: { active: true },
    create: {
      code: "BIENVENIDA10",
      type: "PERCENT",
      value: 10,
      minimum: 20000,
      usageLimit: 500,
      active: true,
    },
  });

  for (const provider of ["Dropi", "Mercado Pago", "Webpay"]) {
    await prisma.integration.upsert({
      where: { provider },
      update: {},
      create: { provider, status: "NOT_CONFIGURED" },
    });
  }

  return NextResponse.json({ ok: true, seeded: true, products: products.length });
}
