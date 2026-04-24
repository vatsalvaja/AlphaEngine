import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  delta,
  sub,
  tone = "neutral",
  children,
}: {
  label: string;
  value: React.ReactNode;
  delta?: number;
  sub?: string;
  tone?: "positive" | "negative" | "neutral";
  children?: React.ReactNode;
}) {
  const toneClass =
    tone === "positive" ? "text-success" : tone === "negative" ? "text-danger" : "text-muted-foreground";

  return (
    <div className="relative rounded-xl border border-border/60 bg-card/40 p-5 backdrop-blur-sm overflow-hidden">
      {/* subtle accent corner */}
      <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-primary/5 blur-2xl" />
      <div className="relative flex items-start justify-between">
        <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {label}
        </div>
        {delta !== undefined && (
          <span
            className={cn(
              "flex items-center gap-0.5 text-xs font-mono tabular px-1.5 py-0.5 rounded",
              delta >= 0 ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
            )}
          >
            {delta >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {delta >= 0 ? "+" : ""}
            {delta.toFixed(2)}%
          </span>
        )}
      </div>
      <div className="relative mt-3 font-display text-3xl md:text-4xl tracking-tight tabular">
        {value}
      </div>
      {sub && <div className={cn("relative mt-1 text-xs font-mono tabular", toneClass)}>{sub}</div>}
      {children}
    </div>
  );
}
