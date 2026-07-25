"use client";

import { useState } from "react";
import { Plus, Save } from "lucide-react";
import { serviceCategories, services as initialServices } from "@/config/site";
import type { Service } from "@/lib/types";
import { AdminPanel } from "@/components/admin/AdminDashboard";

export function AdminServices() {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [selectedId, setSelectedId] = useState(services[0]?.id ?? "");
  const selected = services.find((service) => service.id === selectedId) ?? services[0];

  function updateField<K extends keyof Service>(field: K, value: Service[K]) {
    setServices((current) => current.map((service) => (service.id === selected.id ? { ...service, [field]: value } : service)));
  }

  return (
    <AdminPanel
      title="Servicios"
      text="CRUD editable para categorias, duracion, precio, estado, profesional y disponibilidad online. En modo demo los cambios viven en pantalla; con Supabase se conectan a la tabla services."
      action={<button className="inline-flex h-11 items-center gap-2 bg-espresso px-4 text-sm font-semibold text-white"><Plus size={16} /> Nuevo servicio</button>}
    >
      <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="border border-line bg-surface">
          {services.map((service) => (
            <button
              key={service.id}
              className={`block w-full border-b border-line p-4 text-left text-sm ${selectedId === service.id ? "bg-espresso text-white" : "hover:bg-background"}`}
              onClick={() => setSelectedId(service.id)}
            >
              <span className="font-medium">{service.name}</span>
              <span className="mt-1 block opacity-70">{service.durationMinutes} min</span>
            </button>
          ))}
        </div>
        <div className="border border-line bg-surface p-5">
          {selected ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nombre" value={selected.name} onChange={(value) => updateField("name", value)} />
              <Field label="Slug" value={selected.slug} onChange={(value) => updateField("slug", value)} />
              <label className="block text-sm font-medium text-espresso">
                Categoria
                <select className="mt-2 h-11 w-full border border-line bg-background px-3" value={selected.categoryId} onChange={(event) => updateField("categoryId", event.target.value)}>
                  {serviceCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                </select>
              </label>
              <Field label="Duracion minutos" type="number" value={String(selected.durationMinutes)} onChange={(value) => updateField("durationMinutes", Number(value))} />
              <Field label="Limpieza minutos" type="number" value={String(selected.cleanupMinutes)} onChange={(value) => updateField("cleanupMinutes", Number(value))} />
              <Field label="Precio" type="number" value={String(selected.price ?? "")} onChange={(value) => updateField("price", value ? Number(value) : null)} />
              <label className="flex items-center gap-3 text-sm font-medium text-espresso">
                <input type="checkbox" checked={selected.active} onChange={(event) => updateField("active", event.target.checked)} /> Activo
              </label>
              <label className="flex items-center gap-3 text-sm font-medium text-espresso">
                <input type="checkbox" checked={selected.onlineBookingEnabled} onChange={(event) => updateField("onlineBookingEnabled", event.target.checked)} /> Reserva online
              </label>
              <label className="block text-sm font-medium text-espresso sm:col-span-2">
                Descripcion
                <textarea className="mt-2 min-h-28 w-full border border-line bg-background p-3" value={selected.description} onChange={(event) => updateField("description", event.target.value)} />
              </label>
              <button className="inline-flex h-11 items-center justify-center gap-2 bg-espresso px-4 text-sm font-semibold text-white sm:col-span-2">
                <Save size={16} /> Guardar cambios
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </AdminPanel>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (value: string) => void; type?: string }) {
  return (
    <label className="block text-sm font-medium text-espresso">
      {label}
      <input type={type} className="mt-2 h-11 w-full border border-line bg-background px-3" value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
