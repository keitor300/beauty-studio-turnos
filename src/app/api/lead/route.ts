import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { leadSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos invalidos." }, { status: 400 });
  }

  const supabase = createSupabaseAdminClient();
  if (supabase) {
    await supabase.from("leads").insert({
      name: parsed.data.name,
      phone: parsed.data.phone,
      source_page: parsed.data.sourcePage || null,
    });
  }

  return NextResponse.json({ ok: true });
}
