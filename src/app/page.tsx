import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";
import { ProductCard } from "@/components/product-card";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await prisma.product.findMany({
    where: { status: "ACTIVE" },
    include: { images: true },
    take: 4,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen">
      <StoreHeader />
      <main>
        <section className="relative min-h-[560px] overflow-hidden bg-[#d9d1c3]">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=88"
            alt="Interior elegante de tienda"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />
          <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-center px-5 lg:px-8">
            <div className="max-w-xl text-white">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#e0c98f]">Nueva temporada</p>
              <h1 className="text-5xl font-light leading-[1.05] md:text-7xl">Encuentra tu siguiente favorito.</h1>
              <p className="mt-6 max-w-md text-base leading-7 text-white/85 md:text-lg">
                Seleccionamos propuestas practicas y elegantes para acompañar tu dia a dia.
              </p>
              <Link href="/tienda" className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-white px-7 text-sm font-bold text-black transition hover:bg-[#d4b46f]">
                Ver tienda <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <div className="mb-9 flex items-end justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#a17d38]">Seleccionados</p>
              <h2 className="text-3xl font-semibold md:text-4xl">Productos destacados</h2>
            </div>
            <Link href="/tienda" className="hidden items-center gap-2 text-sm font-bold sm:flex">Ver todo <ArrowRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>

        <section className="bg-[#111] text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:grid-cols-2 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d4b46f]">Compra con confianza</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Despacho claro a todo Chile.</h2>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="border-l border-white/15 pl-4"><p className="text-2xl font-bold">CLP</p><p className="mt-1 text-xs text-white/60">Precios locales</p></div>
              <div className="border-l border-white/15 pl-4"><p className="text-2xl font-bold">Seguro</p><p className="mt-1 text-xs text-white/60">Datos protegidos</p></div>
              <div className="border-l border-white/15 pl-4"><p className="text-2xl font-bold">Asesoría</p><p className="mt-1 text-xs text-white/60">Compra informada</p></div>
            </div>
          </div>
        </section>
      </main>
      <StoreFooter />
    </div>
  );
}
