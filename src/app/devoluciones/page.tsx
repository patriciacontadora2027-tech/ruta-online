import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";

export default function ReturnsPage() {
  return <div className="min-h-screen"><StoreHeader /><main className="mx-auto max-w-3xl px-5 py-16"><h1 className="text-4xl font-semibold">Cambios y devoluciones</h1><p className="mt-7 leading-8 text-black/65">Los plazos, condiciones y canales de cambios deben ser definidos por el comercio y revisados con asesoria legal chilena antes de habilitar ventas reales.</p></main><StoreFooter /></div>;
}
