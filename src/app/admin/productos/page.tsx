import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatClp } from "@/lib/format";
import { ProductManager } from "@/components/product-manager";

export const dynamic = "force-dynamic";

export default async function AdminProducts() {
  const products = await prisma.product.findMany({ include: { images: true }, orderBy: { createdAt: "desc" } });
  return (
    <main className="min-h-screen bg-[#f4f3ef] p-5 lg:p-8">
      <div className="mb-6 flex items-center justify-between"><div><Link href="/admin" className="text-xs text-black/50">← Resumen</Link><h1 className="mt-2 text-3xl font-semibold">Productos</h1></div></div>
      <ProductManager />
      <section className="mt-6 overflow-hidden rounded-sm border border-black/5 bg-white">
        <table className="w-full text-left text-sm"><thead className="bg-[#fafafa] text-xs text-black/50"><tr><th className="px-5 py-3">Producto</th><th className="px-5 py-3">Estado</th><th className="px-5 py-3">Precio</th><th className="px-5 py-3">Stock</th></tr></thead>
          <tbody>{products.map((product) => <tr key={product.id} className="border-t border-black/5"><td className="px-5 py-4"><b>{product.title}</b>{product.isDemo && <span className="ml-2 text-[10px] uppercase text-[#a17d38]">Demostracion</span>}</td><td className="px-5 py-4">{product.status}</td><td className="px-5 py-4">{formatClp(product.price)}</td><td className="px-5 py-4">{product.stock}</td></tr>)}</tbody>
        </table>
      </section>
    </main>
  );
}
