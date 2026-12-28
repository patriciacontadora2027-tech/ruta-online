import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminConfig() {
  const integrations = await prisma.integration.findMany({ orderBy: { provider: "asc" } });
  return (
    <main className="min-h-screen bg-[#f4f3ef] p-5 lg:p-8">
      <Link href="/admin" className="text-xs text-black/50">← Resumen</Link><h1 className="mt-2 text-3xl font-semibold">Configuracion e integraciones</h1>
      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {integrations.map((integration) => <article key={integration.id} className="rounded-sm border border-black/5 bg-white p-5"><div className="flex items-center justify-between"><h2 className="font-semibold">{integration.provider}</h2><span className="rounded-full bg-[#f3eee3] px-3 py-1 text-xs">{integration.status}</span></div><p className="mt-3 text-sm leading-6 text-black/55">Requiere cuenta, credenciales oficiales y configuracion explicita de la propietaria.</p></article>)}
      </div>
    </main>
  );
}
