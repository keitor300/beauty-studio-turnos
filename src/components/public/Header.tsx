"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { businessSettings } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

const nav = [
  ["Inicio", "/"],
  ["Servicios", "/servicios"],
  ["Resultados", "/resultados"],
  ["Nosotras", "/nosotras"],
  ["Preguntas frecuentes", "/preguntas-frecuentes"],
  ["Contacto", "/contacto"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Ir al inicio">
          <span className="grid size-10 place-items-center border border-champagne/40 bg-surface font-serif text-lg text-champagne">
            BE
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-xl text-espresso">{businessSettings.businessName}</span>
            <span className="block text-xs uppercase tracking-[0.24em] text-muted">Beauty studio</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-muted lg:flex" aria-label="Navegacion principal">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-espresso">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/admin" className="text-xs text-muted transition hover:text-espresso">
            Admin
          </Link>
          <Link
            href="/turnos"
            onClick={() => trackEvent("booking_cta_click", { location: "header" })}
            className="inline-flex h-11 items-center justify-center border border-espresso bg-espresso px-5 text-sm font-medium text-white transition hover:bg-champagne hover:text-espresso"
          >
            Reservar turno
          </Link>
        </div>

        <button
          className="grid size-11 place-items-center border border-line bg-surface text-espresso lg:hidden"
          aria-label={open ? "Cerrar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-line bg-surface px-4 py-5 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-4 text-base text-espresso">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
            <Link
              href="/turnos"
              onClick={() => {
                setOpen(false);
                trackEvent("booking_cta_click", { location: "mobile_menu" });
              }}
              className="mt-2 inline-flex h-12 items-center justify-center bg-espresso px-5 text-sm font-medium text-white"
            >
              Reservar turno
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
