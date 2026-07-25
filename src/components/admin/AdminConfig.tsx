"use client";

import { Save } from "lucide-react";
import { AdminPanel } from "@/components/admin/AdminDashboard";
import { businessSettings } from "@/config/site";

const fields = [
  ["businessName", "Nombre del negocio"],
  ["ownerName", "Nombre de la duena"],
  ["whatsapp", "WhatsApp"],
  ["instagram", "Instagram"],
  ["email", "Email"],
  ["address", "Direccion"],
  ["city", "Ciudad"],
  ["neighborhood", "Barrio"],
  ["mapUrl", "Google Maps"],
  ["seoTitle", "SEO titulo"],
] as const;

export function AdminConfig() {
  return (
    <AdminPanel title="Configuracion" text="Datos centralizados del negocio, SEO, WhatsApp, politicas, colores y fotos. Reemplaza placeholders por datos reales antes del lanzamiento definitivo.">
      <form className="grid gap-4 border border-line bg-surface p-5 sm:grid-cols-2">
        {fields.map(([name, label]) => (
          <label key={name} className="block text-sm font-medium text-espresso">
            {label}
            <input name={name} defaultValue={String(businessSettings[name])} className="mt-2 h-11 w-full border border-line bg-background px-3 text-sm" />
          </label>
        ))}
        <label className="block text-sm font-medium text-espresso sm:col-span-2">
          Politica de reserva
          <textarea name="bookingPolicy" defaultValue={businessSettings.bookingPolicy} className="mt-2 min-h-28 w-full border border-line bg-background p-3 text-sm" />
        </label>
        <button className="inline-flex h-11 items-center justify-center gap-2 bg-espresso px-4 text-sm font-semibold text-white sm:col-span-2">
          <Save size={16} /> Guardar configuracion
        </button>
      </form>
    </AdminPanel>
  );
}
