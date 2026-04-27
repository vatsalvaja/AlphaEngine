import { Filter, Plus } from "lucide-react";
import { adminUsers } from "@/lib/admin-data";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminTableCard } from "@/components/admin/admin-table-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Users Management"
        description="Review customer workspaces, subscription status, and account health."
        action={
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl border-border/60 bg-white/[0.03]">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button className="rounded-xl">
              <Plus className="mr-2 h-4 w-4" />
              Add user
            </Button>
          </div>
        }
      />

      <AdminTableCard
        title="Customer directory"
        description="Dummy data table with realistic fields for future API integration."
      >
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="admin-table-head text-left text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Plan</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Joined</th>
                <th className="px-5 py-3 font-medium">MRR</th>
              </tr>
            </thead>
            <tbody>
              {adminUsers.map((user) => (
                <tr key={user.id} className="admin-table-row border-t admin-divider text-slate-300">
                  <td className="px-5 py-4">
                    <div className="font-medium text-white">{user.name}</div>
                    <div className="text-xs text-muted-foreground/80">{user.email}</div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground/60">{user.id}</div>
                  </td>
                  <td className="px-5 py-4">{user.plan}</td>
                  <td className="px-5 py-4">
                    <Badge
                      variant={
                        user.status === "Active"
                          ? "success"
                          : user.status === "Trial"
                            ? "default"
                            : "danger"
                      }
                    >
                      {user.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">{user.joinedAt}</td>
                  <td className="px-5 py-4">{user.mrr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminTableCard>
    </div>
  );
}
