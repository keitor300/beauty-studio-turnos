import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const ADMIN_COOKIE = "beauty_admin_session";

export async function isAdminCookiePresent() {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE)?.value === "1";
}

export async function requireAdmin() {
  if (!(await isAdminCookiePresent())) {
    redirect("/admin/login");
  }
}
