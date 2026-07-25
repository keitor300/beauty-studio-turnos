import { AdminConfig } from "@/components/admin/AdminConfig";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminConfigPage() {
  await requireAdmin();
  return (
    <AdminShell>
      <AdminConfig />
    </AdminShell>
  );
}
