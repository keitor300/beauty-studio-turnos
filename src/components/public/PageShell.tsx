import type { ReactNode } from "react";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { WhatsAppButton } from "@/components/public/WhatsAppButton";

export function PageShell({ children, whatsappMessage }: { children: ReactNode; whatsappMessage?: string }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      {children}
      <Footer />
      <WhatsAppButton message={whatsappMessage} />
    </div>
  );
}
