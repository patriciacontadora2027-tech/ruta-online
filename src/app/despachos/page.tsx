import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";

export default function ShippingPage() {
  return <div className="min-h-screen"><StoreHeader /><main className="mx-auto max-w-3xl px-5 py-16"><h1 className="text-4xl font-semibold">Politicas de despacho</h1><p className="mt-7 leading-8 text-black/65">Las zonas, plazos, tarifas y transportistas deben configurarse antes de publicar. Actualmente la tienda solo presenta una estimacion tecnica y no garantiza despachos ni plazos.</p></main><StoreFooter /></div>;
}
