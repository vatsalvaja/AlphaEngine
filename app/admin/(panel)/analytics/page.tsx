import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminPageHeader } from "@/components/admin/admin-page-header";

const metrics = [
  { label: "Conversion Rate", value: "4.82%", delta: "+0.6%" },
  { label: "Net Revenue Retention", value: "118%", delta: "+3.4%" },
  { label: "Churn", value: "1.9%", delta: "-0.3%" },
  { label: "Avg. Resolution Time", value: "2.4h", delta: "-18m" },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Analytics"
        description="Snapshot metrics and placeholder visual sections for future reporting integrations."
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label} className="admin-panel rounded-[1.6rem] border-0">
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">{metric.label}</p>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{metric.value}</p>
              <p className="mt-3 text-xs text-emerald-300">{metric.delta} last 30 days</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="admin-panel rounded-[1.75rem] border-0">
          <CardHeader>
            <CardTitle className="text-white">Growth funnel</CardTitle>
            <CardDescription>Visual placeholder blocks sized like production charts.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid h-[320px] grid-cols-4 gap-4">
              {[72, 58, 41, 28].map((value, index) => (
                <div key={value} className="flex flex-col justify-end">
                  <div
                    className="rounded-t-2xl bg-gradient-to-t from-primary via-lime-300 to-emerald-400 shadow-[0_18px_36px_-24px_rgba(217,255,79,0.9)]"
                    style={{ height: `${value}%` }}
                  />
                  <p className="mt-3 text-xs text-muted-foreground/80">
                    {["Visitors", "Trials", "Qualified", "Converted"][index]}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="admin-panel rounded-[1.75rem] border-0">
          <CardHeader>
            <CardTitle className="text-white">Traffic mix</CardTitle>
            <CardDescription>Breakdown for dashboard realism.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              ["Organic", 44],
              ["Partner referrals", 27],
              ["Paid campaigns", 18],
              ["Direct", 11],
            ].map(([label, value]) => (
              <div key={label}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">{label}</span>
                  <span className="text-muted-foreground/80">{value}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-white/5">
                  <div className="h-2 rounded-full bg-primary" style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
