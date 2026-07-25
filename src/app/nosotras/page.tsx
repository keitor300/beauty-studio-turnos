import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/public/PageShell";
import { SectionHeading } from "@/components/public/SectionHeading";
import { businessSettings, professionals } from "@/config/site";

export const metadata: Metadata = {
  title: "Nosotras",
  description: "Conoce el enfoque y equipo del beauty studio.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <main className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading title="Un estudio pensado para cuidarte con calma" text={`Completar historia real de ${businessSettings.businessName}, trayectoria de la duena y certificaciones verificables.`} />
          <div className="grid gap-5 sm:grid-cols-2">
            {professionals.map((professional) => (
              <article key={professional.id} className="border border-line bg-surface p-5">
                <div className="relative aspect-[4/5] overflow-hidden bg-line">
                  <Image src={professional.imageUrl} alt={professional.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </div>
                <h2 className="mt-5 font-serif text-2xl text-espresso">{professional.name}</h2>
                <p className="text-sm text-champagne">{professional.role}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{professional.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </main>
    </PageShell>
  );
}
