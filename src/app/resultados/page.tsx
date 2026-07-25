import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/public/PageShell";
import { SectionHeading } from "@/components/public/SectionHeading";
import { galleryItems } from "@/config/site";

export const metadata: Metadata = {
  title: "Resultados",
  description: "Galeria preparada para trabajos reales de cejas, unas y tratamientos.",
};

export default function ResultsPage() {
  return (
    <PageShell>
      <main className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Resultados" text="No se muestran resultados inventados. Reemplaza estas imagenes por fotos reales del estudio, con consentimiento cuando corresponda." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <article key={item.title} className="overflow-hidden border border-line bg-surface">
                <div className="relative aspect-[4/5]">
                  <Image src={item.imageUrl} alt={item.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-champagne">{item.category}</p>
                  <h2 className="mt-2 font-serif text-2xl text-espresso">{item.title}</h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </PageShell>
  );
}
