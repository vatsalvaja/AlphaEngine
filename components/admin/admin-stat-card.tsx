import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function AdminStatCard({
  label,
  value,
  change,
  detail,
}: {
  label: string;
  value: string;
  change: string;
  detail: string;
}) {
  const positive = change.startsWith("+");

  return (
    <Card className="admin-panel rounded-[1.6rem] border-0">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
          </div>
          <span
            className={cn(
              "rounded-full border px-2.5 py-1 text-xs font-medium",
              positive
                ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                : "border-rose-400/20 bg-rose-400/10 text-rose-300"
            )}
          >
            {change}
          </span>
        </div>
        <div className="mt-5 h-px bg-white/6" />
        <p className="mt-4 text-xs text-muted-foreground/80">{detail}</p>
      </CardContent>
    </Card>
  );
}
