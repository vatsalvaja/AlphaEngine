"use client";
import { cn } from "@/lib/utils";
import { useMarketStatus, useClock } from "@/hooks/use-market-status";

export function MarketStatusCard() {
  const status = useMarketStatus();
  const now = useClock();

  const color =
    status.status === "OPEN"
      ? "text-success"
      : status.status === "PRE_OPEN"
        ? "text-amber-400"
        : "text-muted-foreground";

  return (
    <div className="rounded-xl border border-border/60 bg-card/40 p-5">
      <div className="flex items-center justify-between">
        <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Market</div>
        <span className="relative flex h-2 w-2">
          {status.status === "OPEN" && (
            <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-success" />
          )}
          <span
            className={cn(
              "relative inline-flex h-2 w-2 rounded-full",
              status.status === "OPEN"
                ? "bg-success"
                : status.status === "PRE_OPEN"
                  ? "bg-amber-400"
                  : "bg-muted-foreground"
            )}
          />
        </span>
      </div>
      <div className={cn("mt-3 font-display text-3xl tracking-tight", color)}>
        {status.status === "OPEN" ? "LIVE" : status.status === "PRE_OPEN" ? "PRE-OPEN" : "CLOSED"}
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{status.label}</div>

      <div className="mt-4 pt-4 border-t border-border/60 space-y-1.5">
        <Row k="IST" v={now ? now.toLocaleTimeString("en-IN", { hour12: false, timeZone: "Asia/Kolkata" }) : "--:--:--"} />
        <Row k="Next" v={status.nextChange} />
        <Row k="Session" v="NSE · 09:15–15:30" />
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between text-xs font-mono">
      <span className="text-muted-foreground">{k}</span>
      <span className="tabular">{v}</span>
    </div>
  );
}
