"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";

export function StoreHeader() {
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const update = () => {
      const cart = JSON.parse(localStorage.getItem("ruta-cart") ?? "[]") as Array<{ quantity: number }>;
      setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
    };
    update();
    window.addEventListener("ruta-cart-updated", update);
    return () => window.removeEventListener("ruta-cart-updated", update);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <div className="flex items-center gap-2">
          <button className="grid h-10 w-10 place-items-center lg:hidden" type="button" aria-label={open ? "Cerrar menu" : "Abrir menu"} onClick={() => setOpen((value) => !value)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <Link href="/" className="flex items-center gap-2" aria-label="RUTA ONLINE">
            <Image
              src="/logo-premium-fondo-blanco.svg"
              alt="RUTA ONLINE"
              width={52}
              height={58}
              priority
              className="h-12 w-11 object-contain"
            />
            <span className="whitespace-nowrap text-base font-black tracking-[0.08em] md:text-xl md:tracking-[0.14em]">
              RUTA <span className="text-[#c6a15b]">ONLINE</span>
            </span>
          </Link>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-semibold lg:flex" aria-label="Navegacion principal">
          <Link href="/tienda" className="transition hover:text-[#b18a43]">Tienda</Link>
          <Link href="/tienda/novedades" className="transition hover:text-[#b18a43]">Novedades</Link>
          <Link href="/tienda/ofertas" className="transition hover:text-[#b18a43]">Ofertas</Link>
          <Link href="/nosotros" className="transition hover:text-[#b18a43]">Nosotros</Link>
        </nav>
        <div className="flex items-center gap-1">
          <Link href="/tienda" className="grid h-10 w-10 place-items-center" aria-label="Buscar productos"><Search size={20} /></Link>
          <Link href="/cuenta" className="hidden h-10 w-10 place-items-center sm:grid" aria-label="Mi cuenta"><User size={20} /></Link>
          <Link href="/carrito" className="relative grid h-10 w-10 place-items-center" aria-label={`Carrito con ${cartCount} productos`}>
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-[#111] px-1 text-[10px] text-white">{cartCount}</span>}
          </Link>
        </div>
      </div>
      {open && (
        <nav className="border-t border-black/10 bg-white px-5 py-4 lg:hidden" aria-label="Menu movil">
          <div className="flex flex-col gap-4 text-sm font-semibold">
            <Link href="/tienda" onClick={() => setOpen(false)}>Tienda</Link>
            <Link href="/tienda/novedades" onClick={() => setOpen(false)}>Novedades</Link>
            <Link href="/tienda/ofertas" onClick={() => setOpen(false)}>Ofertas</Link>
            <Link href="/nosotros" onClick={() => setOpen(false)}>Nosotros</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
