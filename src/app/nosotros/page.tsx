import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";

export default function AboutPage() {
  return <div className="min-h-screen"><StoreHeader /><main className="mx-auto max-w-3xl px-5 py-16"><p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a17d38]">RUTA ONLINE</p><h1 className="mt-3 text-4xl font-semibold">Sobre nosotros</h1><p className="mt-7 leading-8 text-black/65">RUTA ONLINE es una tienda chilena en construccion, creada para ofrecer una experiencia de compra clara, adaptable y administrable. La informacion comercial, tributaria y de despacho debe completarse por la propietaria antes de iniciar ventas reales.</p></main><StoreFooter /></div>;
}
