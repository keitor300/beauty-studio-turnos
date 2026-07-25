"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { CalendarDays, LayoutDashboard, LogOut, Settings, Sparkles, Users, Clock } from "lucide-react";
import { cx } from "@/lib/format";

const links = [
  ["Dashboard", "/admin", LayoutDashboard],
  ["Turnos", "/admin/turnos", CalendarDays],
  ["Servicios", "/admin/servicios", Sparkles],
  ["Agenda", "/admin/agenda", Clock],
  ["Clientes", "/admin/clientes", Users],
  ["Configuracion", "/admin/configuracion", Settings],
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-[#f7f1e8] text-espresso">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-line bg-surface p-5 lg:block">
        <Link href="/" className="font-serif text-2xl">Beauty Admin</Link>
        <nav className="mt-8 space-y-2">
          {links.map(([label, href, Icon]) => (
            <Link
              key={href as string}
              href={href as string}
              className={cx(
                "flex h-11 items-center gap-3 px-3 text-sm transition",
                pathname === href ? "bg-espresso text-white" : "text-muted hover:bg-background hover:text-espresso",
              )}
            >
              <Icon size={17} /> {label as string}
            </Link>
          ))}
        </nav>
        <button
          className="absolute bottom-5 left-5 right-5 flex h-11 items-center justify-center gap-2 border border-line text-sm text-muted"
          onClick={async () => {
            await fetch("/api/admin/logout", { method: "POST" });
            window.location.href = "/admin/login";
          }}
        >
          <LogOut size={16} /> Salir
        </button>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex min-h-16 items-center gap-3 border-b border-line bg-background/90 px-4 backdrop-blur lg:hidden">
          <select
            className="h-11 flex-1 border border-line bg-surface px-3 text-sm"
            value={pathname}
            onChange={(event) => {
              window.location.href = event.target.value;
            }}
          >
            {links.map(([label, href]) => (
              <option key={href as string} value={href as string}>
                {label as string}
              </option>
            ))}
          </select>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
