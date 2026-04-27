import { AdminRouteGate } from "@/components/admin/admin-route-gate";
import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminRouteGate>
      <AdminShell>{children}</AdminShell>
    </AdminRouteGate>
  );
}
