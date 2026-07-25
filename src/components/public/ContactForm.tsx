"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function ContactForm() {
  const [status, setStatus] = useState("");

  async function submit(formData: FormData) {
    setStatus("Enviando...");
    const response = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(formData)),
      headers: { "content-type": "application/json" },
    });
    setStatus(response.ok ? "Consulta enviada. Te responderemos por WhatsApp." : "No pudimos enviar la consulta.");
    if (response.ok) trackEvent("contact_sent", { location: "contact_page" });
  }

  return (
    <form action={submit} className="border border-line bg-surface p-5 sm:p-7">
      <h2 className="font-serif text-3xl text-espresso">Escribinos</h2>
      <div className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-espresso">
          Nombre
          <input name="name" required className="mt-2 h-12 w-full border border-line bg-background px-3 text-sm" />
        </label>
        <label className="block text-sm font-medium text-espresso">
          WhatsApp
          <input name="phone" required className="mt-2 h-12 w-full border border-line bg-background px-3 text-sm" />
        </label>
        <label className="block text-sm font-medium text-espresso">
          Mensaje
          <textarea name="message" required className="mt-2 min-h-32 w-full border border-line bg-background p-3 text-sm" />
        </label>
      </div>
      <button className="mt-5 inline-flex h-12 items-center justify-center gap-2 bg-espresso px-6 text-sm font-semibold text-white" type="submit">
        <Send size={16} /> Enviar consulta
      </button>
      {status ? <p className="mt-4 text-sm text-muted">{status}</p> : null}
    </form>
  );
}
