"use client";

import { useState } from "react";
import { Ban, Plus } from "lucide-react";
import { AdminPanel } from "@/components/admin/AdminDashboard";
import { businessHours, scheduleBlocks } from "@/config/site";

export function AdminAgenda() {
  const [blocks, setBlocks] = useState(scheduleBlocks);
  return (
    <AdminPanel title="Agenda" text="Configura horarios generales, pausas, bloqueos, vacaciones, feriados y anticipacion de reserva.">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="border border-line bg-surface p-5">
          <h2 className="font-serif text-3xl">Horarios</h2>
          <div className="mt-5 space-y-3">
            {businessHours.map((hour) => (
              <div key={hour.id} className="grid grid-cols-3 gap-3 text-sm">
                <span>Dia {hour.weekday}</span>
                <span>{hour.startTime}</span>
                <span>{hour.endTime}</span>
              </div>
            ))}
          </div>
        </div>
        <form
          className="border border-line bg-surface p-5"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            setBlocks((current) => [
              ...current,
              {
                id: crypto.randomUUID(),
                startAt: String(form.get("startAt")),
                endAt: String(form.get("endAt")),
                reason: String(form.get("reason")),
              },
            ]);
            event.currentTarget.reset();
          }}
        >
          <h2 className="font-serif text-3xl">Bloquear horario</h2>
          <div className="mt-5 grid gap-4">
            <input name="startAt" type="datetime-local" required className="h-11 border border-line bg-background px-3 text-sm" />
            <input name="endAt" type="datetime-local" required className="h-11 border border-line bg-background px-3 text-sm" />
            <input name="reason" placeholder="Motivo" className="h-11 border border-line bg-background px-3 text-sm" />
            <button className="inline-flex h-11 items-center justify-center gap-2 bg-espresso px-4 text-sm font-semibold text-white">
              <Plus size={16} /> Agregar bloqueo
            </button>
          </div>
          <div className="mt-6 space-y-3">
            {blocks.map((block) => (
              <div key={block.id} className="flex items-start gap-3 border border-line bg-background p-3 text-sm">
                <Ban className="mt-0.5 text-champagne" size={16} />
                <div>
                  <p>{block.reason || "Bloqueo"}</p>
                  <p className="text-muted">{block.startAt} - {block.endAt}</p>
                </div>
              </div>
            ))}
          </div>
        </form>
      </div>
    </AdminPanel>
  );
}
