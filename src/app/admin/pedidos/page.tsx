import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatClp } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminOrders() {
  const orders = await prisma.order.findMany({ include: { items: true }, orderBy: { createdAt: "desc" } });
  return (
    <main className="min-h-screen bg-[#f4f3ef] p-5 lg:p-8">
      <Link href="/admin" className="text-xs text-black/50">← Resumen</Link>
      <h1 className="mt-2 text-3xl font-semibold">Pedidos</h1>
      <section className="mt-7 overflow-hidden rounded-sm border border-black/5 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#fafafa] text-xs text-black/50"><tr><th className="px-5 py-3">Pedido</th><th className="px-5 py-3">Cliente</th><th className="px-5 py-3">Pago</th><th className="px-5 py-3">Despacho</th><th className="px-5 py-3">Total</th></tr></thead>
            <tbody>{orders.map((order) => <tr key={order.id} className="border-t border-black/5"><td className="px-5 py-4 font-semibold">{order.number}{order.isDemo && <span className="ml-2 text-[10px] uppercase text-[#a17d38]">Prueba</span>}</td><td className="px-5 py-4">{order.name}<br /><span className="text-xs text-black/50">{order.email}</span></td><td className="px-5 py-4">{order.paymentStatus}</td><td className="px-5 py-4">{order.fulfillmentStatus}</td><td className="px-5 py-4 font-semibold">{formatClp(order.total)}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
