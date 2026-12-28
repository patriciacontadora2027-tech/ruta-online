"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";
import { formatClp } from "@/lib/format";

type CartItem = { productId: string; title: string; price: number; quantity: number };

export default function CheckoutPage() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("ruta-cart") ?? "[]") as CartItem[];
    queueMicrotask(() => setItems(stored));
  }, []);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const couponCode = String(form.get("couponCode") ?? "").trim();
    const paymentMethod = String(form.get("paymentMethod") ?? "TRANSFER");
    const payload = {
      idempotencyKey: crypto.randomUUID(),
      items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
      customer: {
        name: String(form.get("name")),
        email: String(form.get("email")),
        phone: String(form.get("phone")),
      },
      address: {
        region: String(form.get("region")),
        province: String(form.get("province") || ""),
        commune: String(form.get("commune")),
        street: String(form.get("street")),
        apartment: String(form.get("apartment") || ""),
        instructions: String(form.get("instructions") || ""),
      },
      couponCode: couponCode || undefined,
      paymentMethod,
      consent: true,
    };
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? "No fue posible confirmar el pedido.");
        return;
      }
      localStorage.removeItem("ruta-cart");
      window.dispatchEvent(new Event("ruta-cart-updated"));
      router.push(`/pedido/${encodeURIComponent(data.orderNumber)}?demo=${data.duplicate ? "dup" : "yes"}`);
    } catch {
      setError("No fue posible conectar con el servidor.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen"><StoreHeader /><main className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <h1 className="mb-10 text-4xl font-semibold">Finalizar compra</h1>
      {items.length === 0 ? (
        <p className="border border-dashed border-black/15 py-16 text-center">Tu carrito esta vacio.</p>
      ) : (
        <form onSubmit={submit} className="grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="space-y-8">
            <section><h2 className="mb-5 text-xl font-semibold">Datos de contacto</h2><div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-semibold">Nombre y apellidos<input name="name" required minLength={3} className="mt-2 h-12 w-full border border-black/15 px-4 font-normal outline-none focus:border-black" /></label>
              <label className="text-sm font-semibold">Correo electronico<input name="email" type="email" required className="mt-2 h-12 w-full border border-black/15 px-4 font-normal outline-none focus:border-black" /></label>
              <label className="text-sm font-semibold md:col-span-2">Telefono<input name="phone" required minLength={8} className="mt-2 h-12 w-full border border-black/15 px-4 font-normal outline-none focus:border-black" /></label>
            </div></section>
            <section><h2 className="mb-5 text-xl font-semibold">Direccion de entrega</h2><div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-semibold">Region<select name="region" required className="mt-2 h-12 w-full border border-black/15 px-4 font-normal"><option value="">Seleccionar</option><option>Region Metropolitana</option><option>Region de Valparaiso</option><option>Region del Biobio</option><option>Region de La Araucania</option><option>Otra region</option></select></label>
              <label className="text-sm font-semibold">Provincia<input name="province" className="mt-2 h-12 w-full border border-black/15 px-4 font-normal" /></label>
              <label className="text-sm font-semibold">Comuna<input name="commune" required className="mt-2 h-12 w-full border border-black/15 px-4 font-normal" /></label>
              <label className="text-sm font-semibold">Direccion<input name="street" required className="mt-2 h-12 w-full border border-black/15 px-4 font-normal" /></label>
              <label className="text-sm font-semibold">Departamento (opcional)<input name="apartment" className="mt-2 h-12 w-full border border-black/15 px-4 font-normal" /></label>
              <label className="text-sm font-semibold">Indicaciones<input name="instructions" className="mt-2 h-12 w-full border border-black/15 px-4 font-normal" /></label>
            </div></section>
            <section><h2 className="mb-5 text-xl font-semibold">Pago</h2><div className="space-y-3">
              <label className="flex gap-3 border border-black/15 p-4"><input type="radio" name="paymentMethod" value="TRANSFER" defaultChecked /><span><b>Transferencia bancaria</b><small className="block text-black/55">Se habilita con datos bancarios configurados por el comercio.</small></span></label>
              <label className="flex gap-3 border border-black/15 p-4"><input type="radio" name="paymentMethod" value="TEST" /><span><b>Pago de prueba</b><small className="block text-black/55">No realiza cobros reales ni confirma un pago externo.</small></span></label>
            </div></section>
            <label className="flex gap-3 text-sm"><input name="consent" type="checkbox" required />Acepto los terminos y condiciones y autorizo el tratamiento de mis datos para procesar el pedido.</label>
          </div>
          <aside className="h-fit rounded-sm bg-[#f7f4ee] p-6">
            <h2 className="text-xl font-semibold">Resumen</h2>
            <div className="mt-5 divide-y divide-black/10">{items.map((item) => <div key={item.productId} className="flex justify-between gap-4 py-3 text-sm"><span>{item.quantity} × {item.title}</span><b>{formatClp(item.price * item.quantity)}</b></div>)}</div>
            <div className="mt-4 border-t border-black/10 pt-4">
              <label className="text-xs font-semibold">Cupon<input name="couponCode" className="mt-2 h-11 w-full border border-black/15 px-3 font-normal uppercase" /></label>
            </div>
            <div className="mt-5 flex justify-between border-t border-black/10 pt-5"><span className="font-semibold">Subtotal</span><b>{formatClp(subtotal)}</b></div>
            {error && <p className="mt-4 rounded-sm bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={submitting} className="mt-6 h-14 w-full rounded-full bg-black text-sm font-bold text-white disabled:opacity-50">{submitting ? "Procesando..." : "Confirmar pedido"}</button>
            <p className="mt-3 text-center text-xs text-black/50">Este entorno no realiza cobros reales.</p>
          </aside>
        </form>
      )}
    </main><StoreFooter /></div>
  );
}
