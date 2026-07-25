import type { Metadata } from "next";
import { PageShell } from "@/components/public/PageShell";
import { SectionHeading } from "@/components/public/SectionHeading";
import { ServiceCard } from "@/components/public/ServiceCard";
import { serviceCategories, services } from "@/config/site";

export const metadata: Metadata = {
  title: "Servicios",
  description: "Servicios de depilacion laser, cejas y unas con turnos online.",
};

export default function ServicesPage() {
  return (
    <PageShell>
      <main className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Servicios"
            text="Cada ficha permite editar duracion, preparacion, precio, profesional, estado y reserva online."
          />
          <div className="mt-12 space-y-14">
            {serviceCategories.map((category) => (
              <section key={category.id}>
                <div className="mb-6 flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="font-serif text-3xl text-espresso">{category.name}</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{category.description}</p>
                  </div>
                </div>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {services
                    .filter((service) => service.categoryId === category.id && service.active)
                    .map((service) => (
                      <ServiceCard key={service.id} service={service} category={category} />
                    ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </PageShell>
  );
}
