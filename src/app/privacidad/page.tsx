import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";

export default function PrivacyPage() {
  return <div className="min-h-screen"><StoreHeader /><main className="mx-auto max-w-3xl px-5 py-16"><h1 className="text-4xl font-semibold">Politica de privacidad</h1><p className="mt-7 leading-8 text-black/65">RUTA ONLINE procesa datos necesarios para pedidos y administracion. No almacena datos completos de tarjetas. Antes de publicar deben configurarse responsables, consentimientos, conservacion, eliminacion y proveedores autorizados.</p></main><StoreFooter /></div>;
}
