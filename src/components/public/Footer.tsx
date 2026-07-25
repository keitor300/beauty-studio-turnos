import Link from "next/link";
import { Camera, MapPin, MessageCircle } from "lucide-react";
import { businessSettings } from "@/config/site";
import { whatsappUrl } from "@/lib/format";

export function Footer() {
  return (
    <footer className="border-t border-line bg-espresso text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <p className="font-serif text-3xl">{businessSettings.businessName}</p>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/70">
            Turnos online para depilacion laser, cejas y unas. Todos los datos visibles estan centralizados para reemplazarlos por informacion real del negocio.
          </p>
          <p className="mt-6 text-xs text-white/50">{businessSettings.siteCredit}</p>
        </div>
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-champagne">Contacto</p>
          <div className="mt-4 space-y-3 text-sm text-white/75">
            <a className="flex items-center gap-2 hover:text-white" href={whatsappUrl(businessSettings.whatsapp, businessSettings.defaultWhatsAppMessage)}>
              <MessageCircle size={16} /> {businessSettings.whatsapp}
            </a>
            <a className="flex items-center gap-2 hover:text-white" href={businessSettings.instagram}>
              <Camera size={16} /> {businessSettings.instagram}
            </a>
            <a className="flex items-center gap-2 hover:text-white" href={businessSettings.mapUrl}>
              <MapPin size={16} /> {businessSettings.address}, {businessSettings.city}
            </a>
          </div>
        </div>
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-champagne">Navegacion</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white/75">
            <Link href="/servicios">Servicios</Link>
            <Link href="/turnos">Turnos</Link>
            <Link href="/resultados">Resultados</Link>
            <Link href="/contacto">Contacto</Link>
            <Link href="/politicas">Politicas</Link>
            <Link href="/admin">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
