"use client";

import { useMemo, useState } from "react";
import { CalendarPlus, CheckCircle2, MessageCircle, Search, XCircle } from "lucide-react";
import { demoAppointments } from "@/config/site";
import type { Appointment, AppointmentStatus } from "@/lib/types";
import { formatAppointmentDate } from "@/lib/booking";
import { whatsappUrl } from "@/lib/format";
import { businessSettings, services } from "@/config/site";

const statusLabels: Record<AppointmentStatus, string> = {
  pending: "Pendiente",
  confirmed: "Confirmado",
  completed: "Completado",
  cancelled_by_client: "Cancelado por clienta",
  cancelled_by_business: "Cancelado por negocio",
  no_show: "No asistio",
};

export function AdminDashboard({ view = "dashboard" }: { view?: "dashboard" | "appointments" | "clients" }) {
  const [appointments, setAppointments] = useState<Appointment[]>(demoAppointments);
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => appointments.filter((appointment) => `${appointment.customerName} ${appointment.customerPhone}`.toLowerCase().includes(query.toLowerCase())),
    [appointments, query],
  );

  function update(id: string, status: AppointmentStatus) {
    setAppointments((current) => current.map((appointment) => (appointment.id === id ? { ...appointment, status } : appointment)));
  }

  const cards = [
    ["Turnos de hoy", appointments.length],
    ["Pendientes", appointments.filter((appointment) => appointment.status === "pending").length],
    ["Cancelaciones", appointments.filter((appointment) => appointment.status.includes("cancelled")).length],
    ["Nuevas clientas", new Set(appointments.map((appointment) => appointment.customerPhone)).size],
  ];

  if (view === "clients") {
    return (
      <AdminPanel title="Clientes" text="Ficha basica con historial y notas internas. Con Supabase activo se alimenta desde la tabla customers.">
        <div className="overflow-x-auto border border-line bg-surface">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-background text-muted">
              <tr>
                <th className="p-4">Nombre</th>
                <th className="p-4">Telefono</th>
                <th className="p-4">Ultima visita</th>
                <th className="p-4">Notas</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appointment) => (
                <tr key={appointment.id} className="border-t border-line">
                  <td className="p-4 font-medium">{appointment.customerName}</td>
                  <td className="p-4">{appointment.customerPhone}</td>
                  <td className="p-4">{formatAppointmentDate(appointment.startAt)}</td>
                  <td className="p-4 text-muted">{appointment.internalNotes || "Sin notas"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminPanel>
    );
  }

  return (
    <AdminPanel
      title={view === "appointments" ? "Gestion de turnos" : "Dashboard"}
      text="Panel preparado para listar, buscar, confirmar, cancelar, marcar asistencia y abrir WhatsApp con mensaje listo."
      action={
        <button className="inline-flex h-11 items-center justify-center gap-2 bg-espresso px-4 text-sm font-semibold text-white">
          <CalendarPlus size={16} /> Agregar turno manual
        </button>
      }
    >
      {view === "dashboard" ? (
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(([label, value]) => (
            <div key={label as string} className="border border-line bg-surface p-5">
              <p className="text-sm text-muted">{label as string}</p>
              <p className="mt-2 font-serif text-4xl text-espresso">{value as number}</p>
            </div>
          ))}
        </div>
      ) : null}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <Search className="absolute left-3 top-3 text-muted" size={17} />
          <input
            className="h-11 w-full border border-line bg-surface pl-10 pr-3 text-sm"
            placeholder="Buscar por nombre o telefono"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <select className="h-11 border border-line bg-surface px-3 text-sm">
          <option>Todos los servicios</option>
          {services.map((service) => (
            <option key={service.id}>{service.name}</option>
          ))}
        </select>
      </div>
      <div className="overflow-x-auto border border-line bg-surface">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="bg-background text-muted">
            <tr>
              <th className="p-4">Cliente</th>
              <th className="p-4">Servicio</th>
              <th className="p-4">Dia y hora</th>
              <th className="p-4">Estado</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((appointment) => {
              const service = services.find((item) => item.id === appointment.serviceId);
              return (
                <tr key={appointment.id} className="border-t border-line align-top">
                  <td className="p-4">
                    <p className="font-medium">{appointment.customerName}</p>
                    <p className="text-muted">{appointment.customerPhone}</p>
                  </td>
                  <td className="p-4">{service?.name ?? appointment.serviceId}</td>
                  <td className="p-4">{formatAppointmentDate(appointment.startAt)}</td>
                  <td className="p-4">{statusLabels[appointment.status]}</td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      <button className="grid size-9 place-items-center border border-line" title="Confirmar" onClick={() => update(appointment.id, "confirmed")}><CheckCircle2 size={16} /></button>
                      <button className="grid size-9 place-items-center border border-line" title="Cancelar" onClick={() => update(appointment.id, "cancelled_by_business")}><XCircle size={16} /></button>
                      <a className="grid size-9 place-items-center border border-line" title="WhatsApp" href={whatsappUrl(businessSettings.whatsapp, `Hola ${appointment.customerName}, te escribimos por tu turno ${appointment.bookingCode}.`)}><MessageCircle size={16} /></a>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AdminPanel>
  );
}

export function AdminPanel({
  title,
  text,
  action,
  children,
}: {
  title: string;
  text: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-4xl text-espresso">{title}</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{text}</p>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
