import { Download } from "lucide-react";
import { adminOrders } from "@/lib/admin-data";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminTableCard } from "@/components/admin/admin-table-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Orders & Transactions"
        description="Track billing activity, settlements, failed charges, and refunds."
        action={
          <Button variant="outline" className="rounded-xl border-border/60 bg-white/[0.03]">
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        }
      />

      <AdminTableCard
        title="Transaction feed"
        description="Dummy transaction records with status indicators and payment methods."
      >
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="admin-table-head text-left text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Order ID</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Method</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {adminOrders.map((order) => (
                <tr key={order.id} className="admin-table-row border-t admin-divider text-slate-300">
                  <td className="px-5 py-4 font-medium text-white">{order.id}</td>
                  <td className="px-5 py-4">{order.customer}</td>
                  <td className="px-5 py-4">{order.amount}</td>
                  <td className="px-5 py-4">{order.method}</td>
                  <td className="px-5 py-4">
                    <Badge
                      variant={
                        order.status === "Settled"
                          ? "success"
                          : order.status === "Processing"
                            ? "default"
                            : "danger"
                      }
                    >
                      {order.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminTableCard>
    </div>
  );
}
