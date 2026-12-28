import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";
import { PrismaClient, ProductStatus } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg(new pg.Pool({ connectionString: process.env.DATABASE_URL })),
});

async function main() {
  await prisma.review.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.variant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  const categories = await Promise.all([
    prisma.category.create({
      data: { name: "Belleza", slug: "belleza", description: "Rutinas y cuidado personal" },
    }),
    prisma.category.create({
      data: { name: "Tecnologia", slug: "tecnologia", description: "Accesorios para el dia a dia" },
    }),
    prisma.category.create({
      data: { name: "Hogar", slug: "hogar", description: "Practicos complementos para tu espacio" },
    }),
  ]);

  const products = [
    {
      title: "Set Facial Lumiere",
      slug: "set-facial-lumiere",
      description: "Set demostrativo de cuidado facial con limpieza, hidratacion y acabado luminoso.",
      shortDescription: "Rutina facial completa para uso diario.",
      price: 24990,
      compareAtPrice: 29990,
      cost: 14990,
      stock: 18,
      supplier: "Proveedor demostrativo",
      categoryId: categories[0].id,
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85",
    },
    {
      title: "Audifonos Urban Air",
      slug: "audifonos-urban-air",
      description: "Audifonos demostrativos con acabado compacto, conexion bluetooth y estuche de carga.",
      shortDescription: "Sonido compacto para tu rutina.",
      price: 39990,
      compareAtPrice: 46990,
      cost: 22000,
      stock: 9,
      supplier: "Proveedor demostrativo",
      categoryId: categories[1].id,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    },
    {
      title: "Lampara Atmosfera",
      slug: "lampara-atmosfera",
      description: "Lampara decorativa demostrativa con luz calida y silueta minimalista.",
      shortDescription: "Iluminacion calida y elegante.",
      price: 31990,
      compareAtPrice: 35990,
      cost: 17990,
      stock: 12,
      supplier: "Proveedor demostrativo",
      categoryId: categories[2].id,
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    },
    {
      title: "Organizador Multicapa",
      slug: "organizador-multicapa",
      description: "Organizador practico de multiples niveles para orden y almacenamiento.",
      shortDescription: "Ordena tus espacios con estilo.",
      price: 18990,
      compareAtPrice: null,
      cost: 9990,
      stock: 24,
      supplier: "Proveedor demostrativo",
      categoryId: categories[2].id,
      image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85",
    },
  ];

  for (const product of products) {
    await prisma.product.create({
      data: {
        title: product.title,
        slug: product.slug,
        description: product.description,
        shortDescription: product.shortDescription,
        status: ProductStatus.ACTIVE,
        isFeatured: true,
        isDemo: true,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        cost: product.cost,
        supplier: product.supplier,
        stock: product.stock,
        sku: `DEM-${product.slug.slice(0, 5).toUpperCase()}`,
        categoryId: product.categoryId,
        images: {
          create: [{ url: product.image, alt: product.title, position: 0 }],
        },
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
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
