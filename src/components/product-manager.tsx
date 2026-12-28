"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ProductManager() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const body = {
      title: String(form.get("title")),
      description: String(form.get("description")),
      price: Number(form.get("price")),
      compareAtPrice: form.get("compareAtPrice") ? Number(form.get("compareAtPrice")) : undefined,
      cost: Number(form.get("cost") || 0),
      stock: Number(form.get("stock") || 0),
      imageUrl: String(form.get("imageUrl") || "") || undefined,
      status: String(form.get("status")),
    };
    const response = await fetch("/api/admin/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await response.json();
    if (!response.ok) setError(data.error ?? "No fue posible crear el producto.");
    else {
      event.currentTarget.reset();
      router.refresh();
    }
    setSaving(false);
  };
  return (
    <details className="rounded-sm border border-black/5 bg-white">
      <summary className="cursor-pointer px-5 py-4 font-semibold">Crear producto</summary>
      <form onSubmit={submit} className="grid gap-4 border-t border-black/5 p-5 md:grid-cols-2">
        <label className="text-sm font-semibold md:col-span-2">Titulo<input name="title" required className="mt-2 h-11 w-full border border-black/15 px-3" /></label>
        <label className="text-sm font-semibold md:col-span-2">Descripcion<textarea name="description" required rows={3} className="mt-2 w-full border border-black/15 p-3" /></label>
        <label className="text-sm font-semibold">Precio CLP<input name="price" type="number" min="1" required className="mt-2 h-11 w-full border border-black/15 px-3" /></label>
        <label className="text-sm font-semibold">Precio anterior<input name="compareAtPrice" type="number" min="1" className="mt-2 h-11 w-full border border-black/15 px-3" /></label>
        <label className="text-sm font-semibold">Costo proveedor<input name="cost" type="number" min="0" className="mt-2 h-11 w-full border border-black/15 px-3" /></label>
        <label className="text-sm font-semibold">Inventario<input name="stock" type="number" min="0" required className="mt-2 h-11 w-full border border-black/15 px-3" /></label>
        <label className="text-sm font-semibold md:col-span-2">URL de fotografia<input name="imageUrl" type="url" placeholder="https://" className="mt-2 h-11 w-full border border-black/15 px-3" /></label>
        <label className="text-sm font-semibold">Estado<select name="status" className="mt-2 h-11 w-full border border-black/15 px-3"><option value="DRAFT">Borrador</option><option value="ACTIVE">Activo</option><option value="ARCHIVED">Archivado</option></select></label>
        {error && <p className="self-end text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={saving} className="h-11 rounded-full bg-black px-6 text-sm font-bold text-white md:justify-self-end">{saving ? "Guardando..." : "Guardar producto"}</button>
      </form>
    </details>
  );
}
