"use client";

import { MessageCircle } from "lucide-react";
import { businessSettings } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/format";

type Props = {
  message?: string;
};

export function WhatsAppButton({ message = businessSettings.defaultWhatsAppMessage }: Props) {
  return (
    <a
      href={whatsappUrl(businessSettings.whatsapp, message)}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackEvent("whatsapp_click", { message })}
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1f7a4d] text-white shadow-[0_18px_45px_rgba(31,122,77,0.28)] transition hover:-translate-y-0.5 hover:bg-[#17633d]"
      aria-label="Consultar por WhatsApp"
    >
      <MessageCircle size={25} />
    </a>
  );
}
