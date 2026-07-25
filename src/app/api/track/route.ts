import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const EVENTS = new Set([
  "booking_cta_click",
  "booking_flow_started",
  "booking_confirmed",
  "whatsapp_click",
  "instagram_click",
  "contact_sent",
  "service_view",
]);

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name : "";
  if (!EVENTS.has(name)) return NextResponse.json({ ok: true });

  const supabase = createSupabaseAdminClient();
  if (supabase) {
    await supabase.from("analytics_events").insert({
      event_name: name,
      properties: body.properties ?? {},
    });
  }

  return NextResponse.json({ ok: true });
}
