import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, CheckCircle2, MapPin, ShieldCheck, Sparkles, Waves } from "lucide-react";
import { businessSettings, faqs, galleryItems, serviceCategories, services } from "@/config/site";
import { PageShell } from "@/components/public/PageShell";
import { FadeIn } from "@/components/public/FadeIn";
import { SectionHeading } from "@/components/public/SectionHeading";
import { ServiceCard } from "@/components/public/ServiceCard";
import { TrackedLink } from "@/components/public/TrackedLink";
import { whatsappUrl } from "@/lib/format";

const benefits = [
  ["Atencion personalizada", "Cada turno se agenda con tiempo real para consulta y preparacion."],
  ["Protocolos de higiene", "Materiales, camilla y superficies preparados entre sesiones."],
  ["Equipamiento profesional", "La informacion tecnica queda lista para completar con datos reales."],
  ["Seguimiento", "Historial de clientas y notas internas desde el panel."],
  ["Turnos simples", "Reserva desde el celular sin crear cuenta."],
  ["Ambiente comodo", "Una experiencia pensada para llegar, relajarte y resolver."],
];

export function HomePage() {
  const featured = services.slice(0, 3);

  return (
    <PageShell>
      <main>
        <section className="relative overflow-hidden bg-surface">
          <div className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <FadeIn className="py-8">
              <h1 className="max-w-3xl font-serif text-5xl leading-[1.02] text-espresso sm:text-6xl lg:text-7xl">
                Tu momento. Tu cuidado. Tu mejor version.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                Un espacio premium para depilacion laser, cejas y unas, con turnos programados y atencion cuidada desde el primer mensaje.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <TrackedLink
                  href="/turnos"
                  eventName="booking_cta_click"
                  eventProperties={{ location: "hero" }}
                  className="inline-flex h-12 items-center justify-center bg-espresso px-6 text-sm font-semibold text-white transition hover:bg-champagne hover:text-espresso"
                >
                  Reservar turno
                </TrackedLink>
                <a
                  href={whatsappUrl(businessSettings.whatsapp, businessSettings.defaultWhatsAppMessage)}
                  className="inline-flex h-12 items-center justify-center border border-line bg-background px-6 text-sm font-semibold text-espresso transition hover:border-champagne"
                >
                  Consultar por WhatsApp
                </a>
              </div>
              <div className="mt-9 grid gap-4 text-sm text-muted sm:grid-cols-3">
                {["Atencion personalizada", "Tecnologia profesional", "Turnos programados"].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="text-champagne" size={18} /> {item}
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn className="relative min-h-[420px] overflow-hidden border border-line bg-background sm:min-h-[560px]">
              <Image
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1600&q=80"
                alt="Tratamiento estetico premium en estudio luminoso"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </FadeIn>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              title="Servicios pensados para reservar facil"
              text="La carta inicial incluye laser, cejas y unas. Cada precio queda como dato editable hasta cargar valores reales."
            />
            <FadeIn className="mt-10 grid gap-5 md:grid-cols-3">
              {featured.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  category={serviceCategories.find((category) => category.id === service.categoryId)}
                />
              ))}
            </FadeIn>
          </div>
        </section>

        <section className="bg-[#f3eadf] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading title="Por que elegirnos" text="Una experiencia sobria, clara y cuidada para clientas que valoran tiempo, higiene y detalle." />
            <FadeIn className="grid gap-4 sm:grid-cols-2">
              {benefits.map(([title, text], index) => {
                const Icon = [ShieldCheck, Sparkles, Waves, CalendarCheck][index % 4];
                return (
                  <div key={title} className="border-l border-champagne/60 bg-surface px-5 py-5">
                    <Icon className="text-champagne" size={22} />
                    <h3 className="mt-4 font-serif text-2xl text-espresso">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                  </div>
                );
              })}
            </FadeIn>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading align="center" title="Reservar toma tres pasos" />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                ["1", "Elegi el servicio", "Filtra por laser, cejas o unas y revisa duracion, preparacion y precio."],
                ["2", "Selecciona dia y horario", "La agenda muestra unicamente horarios disponibles segun reglas y bloqueos."],
                ["3", "Confirma tus datos", "Recibis codigo de reserva y mensaje de WhatsApp listo para enviar."],
              ].map(([number, title, text]) => (
                <div key={number} className="border border-line bg-surface p-6">
                  <span className="font-serif text-5xl text-champagne">{number}</span>
                  <h3 className="mt-4 font-serif text-2xl text-espresso">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading title="Resultados y trabajos" text="Galeria lista para cargar fotos reales. Los placeholders estan identificados y no representan resultados del estudio." />
              <Link className="text-sm font-semibold text-espresso underline decoration-champagne underline-offset-4" href="/resultados">
                Ver galeria
              </Link>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {galleryItems.map((item) => (
                <div key={item.title} className="overflow-hidden border border-line bg-background">
                  <div className="relative aspect-[4/5]">
                    <Image src={item.imageUrl} alt={item.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  </div>
                  <p className="p-4 text-sm text-muted">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <SectionHeading align="center" title="Preguntas frecuentes" />
            <div className="mt-10 divide-y divide-line border-y border-line">
              {faqs.slice(0, 6).map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="cursor-pointer list-none font-medium text-espresso">{faq.question}</summary>
                  <p className="mt-3 text-sm leading-6 text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-espresso px-4 py-16 text-white sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-serif text-4xl">Reserva tu momento</h2>
              <p className="mt-3 max-w-2xl text-white/70">
                Atencion solo con turno en {businessSettings.address}, {businessSettings.neighborhood}. Horarios editables desde configuracion.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/turnos" className="inline-flex h-12 items-center justify-center bg-white px-6 text-sm font-semibold text-espresso">
                Reservar turno
              </Link>
              <a href={businessSettings.mapUrl} className="inline-flex h-12 items-center justify-center gap-2 border border-white/20 px-6 text-sm font-semibold text-white">
                <MapPin size={16} /> Ubicacion
              </a>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
