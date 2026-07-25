import { AdminAgenda } from "@/components/admin/AdminAgenda";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminAgendaPage() {
  await requireAdmin();
  return (
    <AdminShell>
      <AdminAgenda />
    </AdminShell>
  );
}
