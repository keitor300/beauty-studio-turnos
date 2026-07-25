import type { Metadata } from "next";
import { Camera, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/public/ContactForm";
import { PageShell } from "@/components/public/PageShell";
import { SectionHeading } from "@/components/public/SectionHeading";
import { businessSettings } from "@/config/site";
import { whatsappUrl } from "@/lib/format";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Direccion, WhatsApp, Instagram y formulario de consulta.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <main className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading title="Contacto y ubicacion" text="Atencion solo con turno. Completa direccion y mapa reales desde configuracion." />
            <div className="mt-8 space-y-4 text-sm text-muted">
              <p className="flex items-center gap-2"><MapPin size={18} className="text-champagne" /> {businessSettings.address}, {businessSettings.neighborhood}, {businessSettings.city}</p>
              <a className="flex items-center gap-2 hover:text-espresso" href={whatsappUrl(businessSettings.whatsapp, businessSettings.defaultWhatsAppMessage)}><MessageCircle size={18} className="text-champagne" /> {businessSettings.whatsapp}</a>
              <a className="flex items-center gap-2 hover:text-espresso" href={businessSettings.instagram}><Camera size={18} className="text-champagne" /> {businessSettings.instagram}</a>
            </div>
            <div className="mt-8 overflow-hidden border border-line bg-surface">
              {businessSettings.mapUrl.startsWith("http") ? (
                <iframe title="Mapa del estudio" src={businessSettings.mapUrl} className="h-80 w-full" loading="lazy" />
              ) : (
                <div className="grid h-80 place-items-center p-8 text-center text-sm text-muted">
                  Completar GOOGLE MAPS URL para mostrar el mapa embebido y el boton Como llegar.
                </div>
              )}
            </div>
          </div>
          <ContactForm />
        </div>
      </main>
    </PageShell>
  );
}
