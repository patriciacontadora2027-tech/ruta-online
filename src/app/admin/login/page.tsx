"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
    });
    if (!response.ok) setError("Credenciales incorrectas.");
    else router.push("/admin");
  };
  return (
    <main className="grid min-h-screen place-items-center bg-[#111] px-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-sm bg-white p-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a17d38]">Acceso privado</p>
        <h1 className="mt-2 text-3xl font-semibold">Administracion</h1>
        <label className="mt-7 block text-sm font-semibold">Correo administrativo
          <input name="email" type="email" required className="mt-2 h-12 w-full border border-black/15 px-4" />
        </label>
        <label className="mt-4 block text-sm font-semibold">Contrasena
          <input name="password" type="password" required className="mt-2 h-12 w-full border border-black/15 px-4" />
        </label>
        {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
        <button type="submit" className="mt-6 h-12 w-full rounded-full bg-black text-sm font-bold text-white">Ingresar</button>
        <p className="mt-5 text-xs leading-5 text-black/50">Acceso exclusivo para la administradora. Usa el correo configurado en el entorno de produccion.</p>
      </form>
    </main>
  );
}
