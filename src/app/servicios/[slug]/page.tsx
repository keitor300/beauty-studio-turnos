import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { PageShell } from "@/components/public/PageShell";
import { businessSettings, serviceCategories, services } from "@/config/site";
import { money, whatsappUrl } from "@/lib/format";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.shortDescription,
    openGraph: {
      title: service.name,
      description: service.shortDescription,
      images: [service.imageUrl],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const category = serviceCategories.find((item) => item.id === service.categoryId);
  const whatsappMessage = `Hola, quiero consultar por el servicio ${service.name}.`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "BeautySalon",
      name: businessSettings.businessName,
      address: businessSettings.address,
    },
  };

  return (
    <PageShell whatsappMessage={whatsappMessage}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <main>
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-champagne">{category?.name}</p>
            <h1 className="mt-4 font-serif text-5xl leading-tight text-espresso">{service.name}</h1>
            <p className="mt-5 text-lg leading-8 text-muted">{service.description}</p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm text-muted">
              <span className="border border-line bg-surface px-4 py-2">{service.durationMinutes} min</span>
              <span className="border border-line bg-surface px-4 py-2">{money(service.promotionalPrice ?? service.price)}</span>
              <span className="border border-line bg-surface px-4 py-2">
                {service.onlineBookingEnabled ? "Reserva online disponible" : "Solo consulta"}
              </span>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={`/turnos?servicio=${service.slug}`} className="inline-flex h-12 items-center justify-center bg-espresso px-6 text-sm font-semibold text-white">
                Reservar este servicio
              </Link>
              <a href={whatsappUrl(businessSettings.whatsapp, whatsappMessage)} className="inline-flex h-12 items-center justify-center gap-2 border border-line px-6 text-sm font-semibold text-espresso">
                <MessageCircle size={16} /> Consultar por WhatsApp
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
            <Image src={service.imageUrl} alt={service.name} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" priority />
          </div>
        </section>

        <section className="bg-surface px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
            {[
              ["Beneficios", service.benefits],
              ["Preparacion previa", service.preparation],
              ["Cuidados posteriores", service.aftercare],
            ].map(([title, items]) => (
              <div key={title as string} className="border border-line bg-background p-6">
                <h2 className="font-serif text-3xl text-espresso">{title as string}</h2>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-muted">
                  {(items as string[]).map((item) => (
                    <li key={item} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 shrink-0 text-champagne" size={16} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
