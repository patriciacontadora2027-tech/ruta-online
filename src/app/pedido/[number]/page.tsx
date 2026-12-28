import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";
import { prisma } from "@/lib/prisma";
import { formatClp } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function OrderConfirmation({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  const order = await prisma.order.findUnique({ where: { number } });
  return (
    <div className="min-h-screen"><StoreHeader /><main className="mx-auto min-h-[620px] max-w-3xl px-5 py-16 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#f1eadb] text-[#a17d38]"><CheckCircle2 size={32} /></div>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-[#a17d38]">Pedido registrado</p>
      <h1 className="mt-2 text-4xl font-semibold">{number}</h1>
      {order ? (
        <>
          <p className="mt-5 text-black/60">Gracias, {order.name}. Tu pedido quedó registrado para seguimiento.</p>
          <div className="mt-8 rounded-sm bg-[#f7f4ee] p-6 text-left">
            <div className="flex justify-between text-sm"><span>Total</span><b>{formatClp(order.total)}</b></div>
            <div className="mt-3 flex justify-between text-sm"><span>Estado de pago</span><b>{order.paymentStatus}</b></div>
            <div className="mt-3 flex justify-between text-sm"><span>Estado de despacho</span><b>{order.fulfillmentStatus}</b></div>
          </div>
          {order.isDemo && <p className="mt-5 text-sm text-[#8d6a2d]">Este pedido es una prueba. No se realizó ningún cobro real.</p>}
        </>
      ) : <p className="mt-5 text-black/60">No pudimos encontrar una confirmacion con este numero.</p>}
      <Link href="/tienda" className="mt-8 inline-flex h-12 items-center rounded-full bg-black px-7 text-sm font-bold text-white">Seguir comprando</Link>
    </main><StoreFooter /></div>
  );
}
