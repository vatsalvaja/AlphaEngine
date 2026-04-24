"use client";
import { cn } from "@/lib/utils";
import { useMarketStore, type Timeframe } from "@/store/market";

const TFS: Timeframe[] = ["1m", "5m", "15m", "1h", "1D"];

export function TimeframeTabs() {
  const tf = useMarketStore((s) => s.timeframe);
  const set = useMarketStore((s) => s.setTimeframe);
  return (
    <div className="flex gap-0.5 p-0.5 rounded-md border border-border/60 bg-card/40">
      {TFS.map((t) => (
        <button
          key={t}
          onClick={() => set(t)}
          className={cn(
            "px-2.5 h-7 rounded text-[11px] font-mono tabular transition-colors",
            tf === t ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
