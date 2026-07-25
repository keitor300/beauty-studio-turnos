import { AdminServices } from "@/components/admin/AdminServices";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/admin-auth";

export default async function AdminServicesPage() {
  await requireAdmin();
  return (
    <AdminShell>
      <AdminServices />
    </AdminShell>
  );
}
