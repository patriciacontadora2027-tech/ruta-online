import Link from "next/link";
import Image from "next/image";
import { Package, ShoppingCart, DollarSign, TrendingUp, Settings, LogOut } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatClp } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [orders, products, lowStock] = await Promise.all([
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.product.count({ where: { status: "ACTIVE" } }),
    prisma.product.count({ where: { stock: { lte: 10 }, status: "ACTIVE" } }),
  ]);
  const sales = orders.reduce((sum, order) => sum + order.total, 0);
  const pending = orders.filter((order) => order.status === "PENDING").length;

  return (
    <main className="min-h-screen bg-[#f4f3ef]">
      <div className="flex min-h-screen">
        <aside className="fixed hidden h-screen w-64 flex-col bg-[#111] p-6 text-white lg:flex">
          <Link href="/admin" aria-label="RUTA ONLINE">
            <Image src="/ruta-online-logo.png" alt="RUTA ONLINE" width={88} height={88} className="h-[88px] w-[88px] object-contain" />
          </Link>
          <nav className="mt-10 space-y-2 text-sm">
            <Link href="/admin" className="flex h-11 items-center gap-3 rounded-sm bg-white/10 px-3"><TrendingUp size={18} />Inicio</Link>
            <Link href="/admin/pedidos" className="flex h-11 items-center gap-3 rounded-sm px-3 text-white/65 hover:bg-white/5"><ShoppingCart size={18} />Pedidos</Link>
            <Link href="/admin/productos" className="flex h-11 items-center gap-3 rounded-sm px-3 text-white/65 hover:bg-white/5"><Package size={18} />Productos</Link>
            <Link href="/admin/configuracion" className="flex h-11 items-center gap-3 rounded-sm px-3 text-white/65 hover:bg-white/5"><Settings size={18} />Configuracion</Link>
          </nav>
          <Link href="/" className="mt-auto flex h-11 items-center gap-3 px-3 text-xs text-white/50"><LogOut size={16} />Ver tienda</Link>
        </aside>
        <section className="w-full p-5 lg:ml-64 lg:p-8">
          <div className="mb-8 flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a17d38]">Panel privado</p><h1 className="mt-1 text-3xl font-semibold">Resumen del negocio</h1></div></div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[{ label: "Ventas recientes", value: formatClp(sales), icon: DollarSign }, { label: "Pedidos pendientes", value: pending, icon: ShoppingCart }, { label: "Productos activos", value: products, icon: Package }, { label: "Inventario bajo", value: lowStock, icon: TrendingUp }].map((card) => (
              <div key={card.label} className="rounded-sm border border-black/5 bg-white p-5"><card.icon size={20} className="text-[#a17d38]" /><p className="mt-5 text-xs text-black/55">{card.label}</p><p className="mt-1 text-2xl font-bold">{card.value}</p></div>
            ))}
          </div>
          <section className="mt-6 overflow-hidden rounded-sm border border-black/5 bg-white">
            <div className="border-b border-black/5 px-5 py-4"><h2 className="font-semibold">Pedidos recientes</h2></div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm"><thead className="bg-[#fafafa] text-xs text-black/50"><tr><th className="px-5 py-3">Pedido</th><th className="px-5 py-3">Cliente</th><th className="px-5 py-3">Estado</th><th className="px-5 py-3">Total</th></tr></thead>
                <tbody>{orders.map((order) => <tr key={order.id} className="border-t border-black/5"><td className="px-5 py-4 font-semibold">{order.number}</td><td className="px-5 py-4">{order.name}</td><td className="px-5 py-4"><span className="rounded-full bg-[#f3eee3] px-3 py-1 text-xs">{order.status}</span></td><td className="px-5 py-4 font-semibold">{formatClp(order.total)}</td></tr>)}</tbody>
              </table>
              {orders.length === 0 && <p className="px-5 py-10 text-center text-sm text-black/50">Aun no hay pedidos. Los pedidos de prueba apareceran aqui.</p>}
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
