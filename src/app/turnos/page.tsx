import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { PageShell } from "@/components/public/PageShell";

export const metadata: Metadata = {
  title: "Turnos online",
  description: "Reserva online depilacion laser, cejas y unas.",
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ servicio?: string }>;
}) {
  const { servicio } = await searchParams;
  return (
    <PageShell>
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <BookingFlow initialServiceSlug={servicio} />
      </main>
    </PageShell>
  );
}
