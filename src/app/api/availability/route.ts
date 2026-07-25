import { NextResponse } from "next/server";
import { businessHours, businessSettings, scheduleBlocks, services } from "@/config/site";
import { calculateAvailability } from "@/lib/booking";
import { demoStore } from "@/lib/demo-store";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { Appointment, ScheduleBlock } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const serviceId = searchParams.get("serviceId") ?? "";
  const professionalId = searchParams.get("professionalId");
  const date = searchParams.get("date") ?? "";
  const service = services.find((item) => item.id === serviceId);

  if (!service || !date) {
    return NextResponse.json({ error: "Servicio o fecha invalida." }, { status: 400 });
  }

  let appointments: Appointment[] = demoStore.appointments();
  let blocks: ScheduleBlock[] = scheduleBlocks;
  const supabase = createSupabaseAdminClient();

  if (supabase) {
    const start = `${date}T00:00:00-03:00`;
    const end = `${date}T23:59:59-03:00`;
    const [{ data: appointmentsData }, { data: blocksData }] = await Promise.all([
      supabase
        .from("appointments")
        .select("id, booking_code, service_id, professional_id, start_at, end_at, status, customers(first_name,last_name,phone,email)")
        .gte("start_at", start)
        .lte("start_at", end),
      supabase.from("schedule_blocks").select("id, professional_id, start_at, end_at, reason").lte("start_at", end).gte("end_at", start),
    ]);

    appointments = (appointmentsData ?? []).map((row) => {
      const customer = Array.isArray(row.customers) ? row.customers[0] : row.customers;
      return {
        id: row.id,
        bookingCode: row.booking_code,
        serviceId: row.service_id,
        professionalId: row.professional_id,
        startAt: row.start_at,
        endAt: row.end_at,
        status: row.status,
        customerName: `${customer?.first_name ?? ""} ${customer?.last_name ?? ""}`.trim(),
        customerPhone: customer?.phone ?? "",
        customerEmail: customer?.email ?? null,
      };
    });
    blocks = (blocksData ?? []).map((row) => ({
      id: row.id,
      professionalId: row.professional_id,
      startAt: row.start_at,
      endAt: row.end_at,
      reason: row.reason ?? "",
    }));
  }

  const slots = calculateAvailability({
    date,
    service,
    professionalId,
    businessHours,
    blocks,
    appointments,
    timezone: businessSettings.timezone,
    minAdvanceHours: businessSettings.minAdvanceHours,
    maxAdvanceDays: businessSettings.maxAdvanceDays,
  });

  return NextResponse.json({ slots });
}
