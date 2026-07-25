import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { contactSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos invalidos." }, { status: 400 });
  }

  const supabase = createSupabaseAdminClient();
  if (supabase) {
    await supabase.from("inquiries").insert({
      name: parsed.data.name,
      phone: parsed.data.phone,
      message: parsed.data.message,
      source: "contact_page",
    });
  }

  return NextResponse.json({ ok: true });
}
