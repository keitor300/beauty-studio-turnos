import { NextResponse } from "next/server";
import { businessHours, businessSettings, scheduleBlocks, services } from "@/config/site";
import { calculateAvailability, createBookingCode } from "@/lib/booking";
import { demoStore } from "@/lib/demo-store";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { Appointment } from "@/lib/types";
import { bookingSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Datos invalidos." }, { status: 400 });
  }

  const values = parsed.data;
  const service = services.find((item) => item.id === values.serviceId && item.active && item.onlineBookingEnabled);
  if (!service) {
    return NextResponse.json({ error: "Servicio no disponible para reserva online." }, { status: 400 });
  }

  const date = values.startAt.slice(0, 10);
  const currentAppointments = demoStore.appointments();
  const slot = calculateAvailability({
    date,
    service,
    professionalId: values.professionalId,
    businessHours,
    blocks: scheduleBlocks,
    appointments: currentAppointments,
    timezone: businessSettings.timezone,
    minAdvanceHours: businessSettings.minAdvanceHours,
    maxAdvanceDays: businessSettings.maxAdvanceDays,
  }).find((item) => item.startAt === values.startAt);

  if (!slot) {
    return NextResponse.json({ error: "Ese horario ya no esta disponible. Elegi otro." }, { status: 409 });
  }

  const bookingCode = createBookingCode();
  const customerName = `${values.firstName} ${values.lastName}`.trim();
  const supabase = createSupabaseAdminClient();

  if (supabase) {
    const { data: customer, error: customerError } = await supabase
      .from("customers")
      .upsert(
        {
          first_name: values.firstName,
          last_name: values.lastName,
          phone: values.phone,
          email: values.email || null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "phone" },
      )
      .select("id")
      .single();

    if (customerError || !customer) {
      return NextResponse.json({ error: "No pudimos guardar tus datos. Intentalo nuevamente." }, { status: 500 });
    }

    const { error: appointmentError } = await supabase.from("appointments").insert({
      booking_code: bookingCode,
      customer_id: customer.id,
      service_id: service.id,
      professional_id: values.professionalId || null,
      start_at: slot.startAt,
      end_at: slot.endAt,
      status: "pending",
      customer_notes: values.comment || null,
      source: values.source || null,
      utm_source: values.utmSource || null,
      utm_medium: values.utmMedium || null,
      utm_campaign: values.utmCampaign || null,
      utm_content: values.utmContent || null,
      deposit_status: service.depositRequired ? "pending" : "not_required",
      deposit_amount: service.depositAmount,
    });

    if (appointmentError) {
      return NextResponse.json({ error: "Ese horario ya no esta disponible o no pudo guardarse." }, { status: 409 });
    }
  } else {
    const appointment: Appointment = {
      id: crypto.randomUUID(),
      bookingCode,
      serviceId: service.id,
      professionalId: values.professionalId || null,
      startAt: slot.startAt,
      endAt: slot.endAt,
      status: "pending",
      customerName,
      customerPhone: values.phone,
      customerEmail: values.email || null,
      customerNotes: values.comment || null,
      source: values.source || null,
      utmSource: values.utmSource || null,
      utmMedium: values.utmMedium || null,
      utmCampaign: values.utmCampaign || null,
      utmContent: values.utmContent || null,
      depositStatus: service.depositRequired ? "pending" : "not_required",
      depositAmount: service.depositAmount,
    };
    demoStore.addAppointment(appointment);
  }

  const whatsappMessage = `Hola, reserve ${service.name} para el ${slot.startAt.slice(0, 10)} a las ${slot.label}. Mi codigo es ${bookingCode}.`;
  return NextResponse.json({
    bookingCode,
    serviceName: service.name,
    startAt: slot.startAt,
    customerName,
    whatsappMessage,
  });
}
