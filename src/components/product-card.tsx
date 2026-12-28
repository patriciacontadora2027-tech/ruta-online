"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { formatClp } from "@/lib/format";

type ProductCardProps = {
  product: {
    id: string;
    title: string;
    slug: string;
    price: number;
    compareAtPrice: number | null;
    stock: number;
    isDemo: boolean;
    images: Array<{ url: string; alt: string | null }>;
  };
};

export function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0]?.url;

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("ruta-cart") ?? "[]") as Array<{ productId: string; title: string; price: number; quantity: number; image: string }>;
    const existing = cart.find((item) => item.productId === product.id);
    if (existing) existing.quantity += 1;
    else cart.push({ productId: product.id, title: product.title, price: product.price, quantity: 1, image });
    localStorage.setItem("ruta-cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("ruta-cart-updated"));
  };

  return (
    <article className="group">
      <Link href={`/producto/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-sm bg-[#f2efe8]">
        {image ? (
          <Image src={image} alt={product.images[0]?.alt ?? product.title} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
        ) : (
          <div className="grid h-full place-items-center text-sm text-black/40">Sin fotografia</div>
        )}
        {product.compareAtPrice && <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[11px] font-bold">Oferta</span>}
      </Link>
      <div className="pt-4">
        <Link href={`/producto/${product.slug}`}><h3 className="font-semibold">{product.title}</h3></Link>
        {product.isDemo && <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-[#a17d38]">Producto demostrativo</p>}
        <div className="mt-2 flex items-end justify-between gap-3">
          <div>
            <p className="font-bold">{formatClp(product.price)}</p>
            {product.compareAtPrice && <p className="text-xs text-black/40 line-through">{formatClp(product.compareAtPrice)}</p>}
          </div>
          <button type="button" onClick={addToCart} disabled={product.stock <= 0} className="grid h-10 w-10 place-items-center rounded-full border border-black/15 transition hover:border-black hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-40" aria-label={`Agregar ${product.title} al carrito`}>
            <ShoppingBag size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}
