import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import Link from "next/link";
import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";
import { prisma } from "@/lib/prisma";
import { formatClp } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function CustomerAccountPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("ruta_customer_session")?.value;
  if (!token) return null;
  const secret = new TextEncoder().encode(process.env.AUTH_SECRET ?? "ruta-online-development-secret");
  const verified = await jwtVerify(token, secret);
  const customerId = String(verified.payload.customerId);
  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
    include: { orders: { orderBy: { createdAt: "desc" } } },
  });
  if (!customer) return null;

  return (
    <div className="min-h-screen">
      <StoreHeader />
      <main className="mx-auto min-h-[620px] max-w-5xl px-5 py-12">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a17d38]">Mi cuenta</p>
        <h1 className="mt-2 text-4xl font-semibold">Hola, {customer.name}</h1>
        <section className="mt-8 rounded-sm border border-black/10 p-6">
          <h2 className="text-xl font-semibold">Mis pedidos</h2>
          {customer.orders.length === 0 ? (
            <p className="mt-5 text-sm text-black/55">Aun no tienes pedidos registrados.</p>
          ) : (
            <div className="mt-5 divide-y divide-black/10">{customer.orders.map((order) => (
              <Link key={order.id} href={`/pedido/${order.number}`} className="flex items-center justify-between py-4">
                <div><p className="font-semibold">{order.number}</p><p className="mt-1 text-xs text-black/50">{order.status}</p></div>
                <b>{formatClp(order.total)}</b>
              </Link>
            ))}</div>
          )}
        </section>
      </main>
      <StoreFooter />
    </div>
  );
}
