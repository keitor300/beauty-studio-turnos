"use client";

import { useState } from "react";
import { LockKeyhole, Loader2 } from "lucide-react";

export function AdminLogin() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(formData: FormData) {
    setLoading(true);
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData)),
    });
    const payload = (await response.json()) as { error?: string };
    setLoading(false);
    if (!response.ok) {
      setError(payload.error || "No pudimos ingresar.");
      return;
    }
    window.location.href = "/admin";
  }

  return (
    <form action={submit} className="mx-auto max-w-md border border-line bg-surface p-6 shadow-[0_24px_70px_rgba(42,33,27,0.08)]">
      <LockKeyhole className="text-champagne" size={28} />
      <h1 className="mt-4 font-serif text-4xl text-espresso">Panel administrativo</h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        Ingresa con Supabase Auth o con ADMIN_DEMO_PASSWORD si estas probando sin credenciales.
      </p>
      <div className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-espresso">
          Email
          <input name="email" type="email" required className="mt-2 h-12 w-full border border-line bg-background px-3 text-sm" />
        </label>
        <label className="block text-sm font-medium text-espresso">
          Contrasena
          <input name="password" type="password" required className="mt-2 h-12 w-full border border-line bg-background px-3 text-sm" />
        </label>
      </div>
      {error ? <p className="mt-4 border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
      <button disabled={loading} className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 bg-espresso px-6 text-sm font-semibold text-white disabled:opacity-70">
        {loading ? <Loader2 className="animate-spin" size={18} /> : <LockKeyhole size={16} />}
        Ingresar
      </button>
    </form>
  );
}
