import Link from "next/link";
import Image from "next/image";

export function StoreFooter() {
  return (
    <footer className="border-t border-black/10 bg-[#111] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Link href="/" aria-label="RUTA ONLINE">
            <Image src="/ruta-online-logo.png" alt="RUTA ONLINE" width={112} height={112} className="h-28 w-28 object-contain" />
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/65">Una experiencia de compra elegante, clara y preparada para crecer desde Chile.</p>
        </div>
        <div>
          <p className="mb-4 text-sm font-bold">Comprar</p>
          <div className="flex flex-col gap-3 text-sm text-white/65">
            <Link href="/tienda">Tienda</Link><Link href="/tienda/ofertas">Ofertas</Link><Link href="/tienda/novedades">Novedades</Link>
          </div>
        </div>
        <div>
          <p className="mb-4 text-sm font-bold">Informacion</p>
          <div className="flex flex-col gap-3 text-sm text-white/65">
            <Link href="/nosotros">Sobre nosotros</Link><Link href="/despachos">Despachos</Link><Link href="/devoluciones">Cambios y devoluciones</Link><Link href="/privacidad">Privacidad</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/50">© {new Date().getFullYear()} RUTA ONLINE. Todos los derechos reservados.</div>
    </footer>
  );
}
