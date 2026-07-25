import type { Metadata } from "next";
import { PageShell } from "@/components/public/PageShell";
import { SectionHeading } from "@/components/public/SectionHeading";
import { businessSettings } from "@/config/site";

export const metadata: Metadata = {
  title: "Politicas de reserva",
  description: "Politicas de turnos, cancelaciones, privacidad y senas.",
};

export default function PoliciesPage() {
  return (
    <PageShell>
      <main className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading title="Politicas" text="Texto base editable. Reemplazar por condiciones reales antes de publicar con datos finales." />
          <div className="mt-10 space-y-8 text-sm leading-7 text-muted">
            <section>
              <h2 className="font-serif text-3xl text-espresso">Reservas</h2>
              <p className="mt-3">{businessSettings.bookingPolicy}</p>
            </section>
            <section>
              <h2 className="font-serif text-3xl text-espresso">Cancelaciones</h2>
              <p className="mt-3">Las cancelaciones y reprogramaciones se preparan para validarse con codigo de reserva, telefono y enlace/token seguro. No se exponen datos de otras clientas.</p>
            </section>
            <section>
              <h2 className="font-serif text-3xl text-espresso">Senas y pagos</h2>
              <p className="mt-3">La arquitectura incluye campos de sena y estado de pago, pero no hay cobros online activos hasta configurar credenciales reales del proveedor elegido.</p>
            </section>
            <section>
              <h2 className="font-serif text-3xl text-espresso">Privacidad</h2>
              <p className="mt-3">Se guardan datos basicos necesarios para gestionar turnos: nombre, telefono, email opcional y comentarios. No se deben registrar datos clinicos sensibles innecesarios.</p>
            </section>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
