"use client";

import { ShoppingBag } from "lucide-react";
import { useState } from "react";

type Props = {
  product: {
    id: string;
    title: string;
    price: number;
    stock: number;
    images: Array<{ url: string }>;
  };
};

export function AddToCartButton({ product }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const add = () => {
    const cart = JSON.parse(localStorage.getItem("ruta-cart") ?? "[]") as Array<{ productId: string; title: string; price: number; quantity: number; image: string }>;
    const existing = cart.find((item) => item.productId === product.id);
    if (existing) existing.quantity = Math.min(existing.quantity + quantity, product.stock);
    else cart.push({ productId: product.id, title: product.title, price: product.price, quantity: Math.min(quantity, product.stock), image: product.images[0]?.url ?? "" });
    localStorage.setItem("ruta-cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("ruta-cart-updated"));
    setAdded(true);
  };

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <span className="text-sm font-semibold">Cantidad</span>
        <div className="flex h-12 border border-black/15">
          <button type="button" className="w-11" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Disminuir cantidad">−</button>
          <span className="grid w-12 place-items-center border-x border-black/15 text-sm">{quantity}</span>
          <button type="button" className="w-11" onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))} aria-label="Aumentar cantidad">+</button>
        </div>
      </div>
      <button type="button" onClick={add} disabled={product.stock <= 0} className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-[#111] text-sm font-bold text-white transition hover:bg-[#b18a43] disabled:cursor-not-allowed disabled:opacity-40">
        <ShoppingBag size={18} /> {added ? "Agregado al carrito" : "Agregar al carrito"}
      </button>
    </div>
  );
}
