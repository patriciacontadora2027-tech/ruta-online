"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";
import { formatClp } from "@/lib/format";

type CartItem = { productId: string; title: string; price: number; quantity: number; image: string };

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("ruta-cart") ?? "[]") as CartItem[];
    queueMicrotask(() => setItems(stored));
  }, []);
  const save = (next: CartItem[]) => {
    setItems(next);
    localStorage.setItem("ruta-cart", JSON.stringify(next));
    window.dispatchEvent(new Event("ruta-cart-updated"));
  };
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen"><StoreHeader /><main className="mx-auto min-h-[620px] max-w-7xl px-5 py-12 lg:px-8">
      <h1 className="mb-10 text-4xl font-semibold">Tu carrito</h1>
      {items.length === 0 ? (
        <div className="border border-dashed border-black/15 py-20 text-center"><p className="font-semibold">Tu carrito esta vacio.</p><Link href="/tienda" className="mt-5 inline-block rounded-full bg-black px-6 py-3 text-sm font-bold text-white">Explorar productos</Link></div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="divide-y divide-black/10 border-y border-black/10">
            {items.map((item) => (
              <div key={item.productId} className="grid grid-cols-[88px_1fr_auto] gap-4 py-5">
                <div className="relative h-[112px] overflow-hidden rounded-sm bg-[#f2efe8]">{item.image && <Image src={item.image} alt={item.title} fill sizes="88px" className="object-cover" />}</div>
                <div><p className="font-semibold">{item.title}</p><p className="mt-2 text-sm">{formatClp(item.price)}</p>
                  <div className="mt-4 flex h-9 w-28 border border-black/15"><button type="button" className="w-9" onClick={() => save(items.map((entry) => entry.productId === item.productId ? { ...entry, quantity: Math.max(1, entry.quantity - 1) } : entry))}>−</button><span className="grid w-10 place-items-center border-x border-black/15 text-sm">{item.quantity}</span><button type="button" className="w-9" onClick={() => save(items.map((entry) => entry.productId === item.productId ? { ...entry, quantity: entry.quantity + 1 } : entry))}>+</button></div>
                </div>
                <button type="button" onClick={() => save(items.filter((entry) => entry.productId !== item.productId))} className="self-start text-black/45 hover:text-black" aria-label={`Eliminar ${item.title}`}><Trash2 size={18} /></button>
              </div>
            ))}
          </div>
          <aside className="h-fit rounded-sm bg-[#f7f4ee] p-6">
            <h2 className="text-xl font-semibold">Resumen</h2>
            <div className="mt-6 flex justify-between border-t border-black/10 pt-5"><span className="font-semibold">Subtotal</span><span className="font-bold">{formatClp(subtotal)}</span></div>
            <p className="mt-3 text-xs leading-5 text-black/55">El despacho se calcula al confirmar la direccion.</p>
            <Link href="/checkout" className="mt-6 flex h-14 items-center justify-center rounded-full bg-black text-sm font-bold text-white">Continuar compra</Link>
          </aside>
        </div>
      )}
    </main><StoreFooter /></div>
  );
}
