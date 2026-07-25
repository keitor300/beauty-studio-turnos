import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminAppointmentsPage() {
  await requireAdmin();
  return (
    <AdminShell>
      <AdminDashboard view="appointments" />
    </AdminShell>
  );
}
