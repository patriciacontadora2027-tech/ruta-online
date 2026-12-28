import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";
import { ProductCard } from "@/components/product-card";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function StorePage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const products = await prisma.product.findMany({
    where: {
      status: "ACTIVE",
      OR: q ? [
        { title: { contains: q } },
        { description: { contains: q } },
        { sku: { contains: q } },
      ] : undefined,
    },
    include: { images: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen">
      <StoreHeader />
      <main className="mx-auto min-h-[620px] max-w-7xl px-5 py-12 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#a17d38]">Catalogo</p>
            <h1 className="text-4xl font-semibold">Todos los productos</h1>
          </div>
          <form action="/tienda" className="flex w-full max-w-md">
            <input name="q" defaultValue={q} placeholder="Buscar por nombre o SKU" className="h-12 min-w-0 flex-1 border border-r-0 border-black/15 px-4 outline-none focus:border-black" />
            <button type="submit" className="h-12 bg-black px-6 text-sm font-bold text-white">Buscar</button>
          </form>
        </div>
        {products.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="rounded-sm border border-dashed border-black/15 py-20 text-center">
            <p className="font-semibold">No encontramos productos.</p>
            <p className="mt-2 text-sm text-black/55">Prueba con otro termino de busqueda.</p>
          </div>
        )}
      </main>
      <StoreFooter />
    </div>
  );
}
