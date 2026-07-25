import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock, Sparkles } from "lucide-react";
import type { Service, ServiceCategory } from "@/lib/types";
import { money } from "@/lib/format";

export function ServiceCard({ service, category }: { service: Service; category?: ServiceCategory }) {
  return (
    <article className="group overflow-hidden border border-line bg-surface">
      <div className="relative aspect-[4/3] overflow-hidden bg-line">
        <Image
          src={service.imageUrl}
          alt={service.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-champagne">
          <Sparkles size={14} /> {category?.name ?? "Servicio"}
        </div>
        <h3 className="mt-3 font-serif text-2xl text-espresso">{service.name}</h3>
        <p className="mt-3 min-h-14 text-sm leading-6 text-muted">{service.shortDescription}</p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            <Clock size={16} /> {service.durationMinutes} min
          </span>
          <span>{money(service.promotionalPrice ?? service.price)}</span>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Link className="inline-flex h-11 items-center justify-center border border-line text-sm font-medium text-espresso transition hover:border-champagne" href={`/servicios/${service.slug}`}>
            Ver detalle
          </Link>
          <Link className="inline-flex h-11 items-center justify-center gap-2 bg-espresso text-sm font-medium text-white transition hover:bg-champagne hover:text-espresso" href={`/turnos?servicio=${service.slug}`}>
            <CalendarDays size={16} /> Reservar
          </Link>
        </div>
      </div>
    </article>
  );
}
