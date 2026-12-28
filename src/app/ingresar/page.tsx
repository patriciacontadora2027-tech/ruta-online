"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { StoreHeader } from "@/components/store-header";
import { StoreFooter } from "@/components/store-footer";

export default function CustomerAuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const body = mode === "register"
      ? {
          name: String(form.get("name")),
          email: String(form.get("email")),
          phone: String(form.get("phone") || ""),
          password: String(form.get("password")),
          consent: form.get("consent") === "on",
        }
      : { email: String(form.get("email")), password: String(form.get("password")) };
    const response = await fetch(mode === "register" ? "/api/customer/register" : "/api/customer/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    if (!response.ok) setError(data.error ?? "No fue posible acceder.");
    else router.push("/cuenta");
    setLoading(false);
  };

  return (
    <div className="min-h-screen">
      <StoreHeader />
      <main className="mx-auto flex min-h-[620px] max-w-md items-center px-5 py-12">
        <form onSubmit={submit} className="w-full rounded-sm border border-black/10 p-6">
          <div className="mb-6 grid grid-cols-2 rounded-full bg-[#f4f1ea] p-1">
            <button type="button" onClick={() => setMode("login")} className={`h-10 rounded-full text-sm font-bold ${mode === "login" ? "bg-white shadow-sm" : "text-black/55"}`}>Ingresar</button>
            <button type="button" onClick={() => setMode("register")} className={`h-10 rounded-full text-sm font-bold ${mode === "register" ? "bg-white shadow-sm" : "text-black/55"}`}>Crear cuenta</button>
          </div>
          {mode === "register" && (
            <label className="mb-4 block text-sm font-semibold">Nombre completo
              <input name="name" required minLength={3} className="mt-2 h-12 w-full border border-black/15 px-4" />
            </label>
          )}
          <label className="mb-4 block text-sm font-semibold">Correo electronico
            <input name="email" type="email" required className="mt-2 h-12 w-full border border-black/15 px-4" />
          </label>
          {mode === "register" && (
            <label className="mb-4 block text-sm font-semibold">Telefono
              <input name="phone" className="mt-2 h-12 w-full border border-black/15 px-4" />
            </label>
          )}
          <label className="block text-sm font-semibold">Contrasena
            <input name="password" type="password" required minLength={mode === "register" ? 8 : 1} className="mt-2 h-12 w-full border border-black/15 px-4" />
          </label>
          {mode === "register" && (
            <label className="mt-5 flex gap-3 text-xs leading-5">
              <input name="consent" type="checkbox" required />
              Acepto el tratamiento de mis datos para crear y administrar mi cuenta.
            </label>
          )}
          {error && <p className="mt-4 rounded-sm bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={loading} className="mt-6 h-12 w-full rounded-full bg-black text-sm font-bold text-white disabled:opacity-50">
            {loading ? "Procesando..." : mode === "login" ? "Ingresar" : "Crear cuenta"}
          </button>
          <Link href="/despachos" className="mt-5 block text-center text-xs text-black/50">Necesito ayuda con mi pedido</Link>
        </form>
      </main>
      <StoreFooter />
    </div>
  );
}
