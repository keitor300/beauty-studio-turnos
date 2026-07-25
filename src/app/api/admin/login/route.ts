import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { ADMIN_COOKIE } from "@/lib/admin-auth";
import { env, hasSupabasePublicEnv } from "@/lib/env";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: string; password?: string } | null;
  const email = body?.email?.trim().toLowerCase() ?? "";
  const password = body?.password ?? "";

  if (!email || !password) {
    return NextResponse.json({ error: "Ingresa email y contrasena." }, { status: 400 });
  }

  if (hasSupabasePublicEnv()) {
    if (env.adminAllowedEmails.length && !env.adminAllowedEmails.includes(email)) {
      return NextResponse.json({ error: "El email no esta autorizado como administrador." }, { status: 403 });
    }

    const supabase = createClient(env.supabaseUrl, env.supabasePublishableKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return NextResponse.json({ error: "Credenciales invalidas." }, { status: 401 });
    }
  } else if (!env.adminDemoPassword || password !== env.adminDemoPassword) {
    return NextResponse.json(
      {
        error:
          "Admin no configurado. Define ADMIN_DEMO_PASSWORD para demo o conecta Supabase Auth para produccion.",
      },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}
