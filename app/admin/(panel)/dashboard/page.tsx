import { Download, Plus } from "lucide-react";
import { adminActivity, adminOverviewStats, adminSegments, adminUsers } from "@/lib/admin-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminStatCard } from "@/components/admin/admin-stat-card";
import { AdminTableCard } from "@/components/admin/admin-table-card";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Dashboard"
        description="Monitor revenue, customer growth, billing events, and operational risk from a single control plane."
        action={
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl border-border/60 bg-white/[0.03]">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button className="rounded-xl">
              <Plus className="mr-2 h-4 w-4" />
              Create report
            </Button>
          </div>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {adminOverviewStats.map((stat) => (
          <AdminStatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <AdminTableCard
          title="Priority customers"
          description="Recently active workspaces and current commercial status."
        >
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="admin-table-head text-left text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium">Plan</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">MRR</th>
                </tr>
              </thead>
              <tbody>
                {adminUsers.slice(0, 5).map((user) => (
                  <tr key={user.id} className="admin-table-row border-t admin-divider text-slate-300">
                    <td className="px-5 py-4">
                      <div className="font-medium text-white">{user.name}</div>
                      <div className="text-xs text-muted-foreground/80">{user.email}</div>
                    </td>
                    <td className="px-5 py-4">{user.plan}</td>
                    <td className="px-5 py-4">
                      <Badge variant={user.status === "Active" ? "success" : user.status === "Trial" ? "default" : "danger"}>
                        {user.status}
                      </Badge>
                    </td>
                    <td className="px-5 py-4">{user.mrr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AdminTableCard>

        <Card className="admin-panel rounded-[1.75rem] border-0">
          <CardHeader>
            <CardTitle className="text-white">Recent activity</CardTitle>
            <CardDescription>Operational events worth reviewing.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {adminActivity.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/8 bg-white/[0.025] p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-medium text-white">{item.title}</p>
                  <span className="text-xs text-muted-foreground/80">{item.time}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card className="admin-panel rounded-[1.75rem] border-0">
          <CardHeader>
            <CardTitle className="text-white">Revenue by segment</CardTitle>
            <CardDescription>Commercial performance split by subscription tier.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {adminSegments.map((segment) => (
              <div key={segment.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">{segment.name}</span>
                  <span className="text-muted-foreground/80">{segment.accounts} accounts</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white/5">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-primary via-lime-300 to-emerald-400"
                    style={{ width: `${Math.min(segment.accounts / 12, 100)}%` }}
                  />
                </div>
                <div className="mt-2 text-xs text-emerald-300">{segment.growth}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="admin-panel rounded-[1.75rem] border-0">
          <CardHeader>
            <CardTitle className="text-white">Admin checklist</CardTitle>
            <CardDescription>Example operational tasks for a realistic SaaS panel.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {[
              "Review failed invoices",
              "Approve refund requests",
              "Verify new enterprise domains",
              "Audit dormant accounts",
              "Inspect webhook latency",
              "Refresh pricing experiments",
            ].map((task) => (
              <div key={task} className="rounded-2xl border border-white/8 bg-white/[0.025] p-4 text-sm text-slate-300">
                {task}
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
