"use client";

import { createBrowserClient } from "@supabase/ssr";
import { env, hasSupabasePublicEnv } from "@/lib/env";

export function createSupabaseBrowserClient() {
  if (!hasSupabasePublicEnv()) return null;
  return createBrowserClient(env.supabaseUrl, env.supabasePublishableKey);
}
