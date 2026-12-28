import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";
import { ProductCard } from "@/components/product-card";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function OffersPage() {
  const products = await prisma.product.findMany({
    where: { status: "ACTIVE", compareAtPrice: { not: null } },
    include: { images: true },
  });
  return (
    <div className="min-h-screen"><StoreHeader /><main className="mx-auto min-h-[620px] max-w-7xl px-5 py-12 lg:px-8">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#a17d38]">Ahorra</p><h1 className="mb-10 text-4xl font-semibold">Ofertas</h1>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
    </main><StoreFooter /></div>
  );
}
