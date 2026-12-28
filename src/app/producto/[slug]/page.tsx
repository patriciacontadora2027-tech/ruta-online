import Image from "next/image";
import { notFound } from "next/navigation";
import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { formatClp } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { images: true, category: true, variants: true },
  });
  if (!product || product.status !== "ACTIVE") notFound();
  const image = product.images[0]?.url;

  return (
    <div className="min-h-screen"><StoreHeader /><main className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">
      <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[#f2efe8]">
          {image ? <Image src={image} alt={product.images[0]?.alt ?? product.title} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /> : <div className="grid h-full place-items-center">Sin fotografia</div>}
        </div>
        <div className="md:pt-6">
          {product.category && <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#a17d38]">{product.category.name}</p>}
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">{product.title}</h1>
          {product.isDemo && <p className="mt-3 rounded-sm bg-[#f7f4ee] px-3 py-2 text-xs font-semibold text-[#8d6a2d]">Producto demostrativo para pruebas</p>}
          <div className="mt-6 flex items-baseline gap-3">
            <p className="text-2xl font-bold">{formatClp(product.price)}</p>
            {product.compareAtPrice && <p className="text-sm text-black/40 line-through">{formatClp(product.compareAtPrice)}</p>}
          </div>
          <p className="mt-6 leading-7 text-black/65">{product.description}</p>
          {product.variants.length > 0 && (
            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold">Opciones</p>
              <div className="flex flex-wrap gap-2">{product.variants.map((variant) => <button key={variant.id} type="button" className="border border-black/15 px-4 py-2 text-sm">{variant.name}: {variant.value}</button>)}</div>
            </div>
          )}
          <div className="mt-8"><AddToCartButton product={product} /></div>
          <div className="mt-8 grid grid-cols-2 border-y border-black/10 py-5 text-sm">
            <div><p className="font-semibold">Despacho</p><p className="mt-1 text-black/55">A definir por zona</p></div>
            <div className="border-l border-black/10 pl-5"><p className="font-semibold">Disponibilidad</p><p className="mt-1 text-black/55">{product.stock > 0 ? "En stock" : "Agotado"}</p></div>
          </div>
        </div>
      </div>
    </main><StoreFooter /></div>
  );
}
