"use client";
import { useState } from "react";
import { cn, formatINR, formatDateTime } from "@/lib/utils";
import { PageHeader } from "@/components/app/page-header";
import { Badge } from "@/components/ui/badge";
import { useMarketStore } from "@/store/market";
import type { Trade } from "@/mock/generate";

type Filter = "ALL" | "OPEN" | "CLOSED" | "WIN" | "LOSS";

export default function TradesPage() {
  const trades = useMarketStore((s) => s.trades);
  const [filter, setFilter] = useState<Filter>("ALL");

  const filtered = trades.filter((t) => {
    if (filter === "ALL") return true;
    if (filter === "OPEN" || filter === "CLOSED") return t.status === filter;
    if (filter === "WIN") return t.pnl > 0;
    if (filter === "LOSS") return t.pnl < 0;
    return true;
  });

  const totalPnl = trades.reduce((acc, t) => acc + t.pnl, 0);
  const wins = trades.filter((t) => t.pnl > 0).length;
  const losses = trades.filter((t) => t.pnl < 0).length;

  return (
    <div className="p-6 md:p-8 space-y-6">
      <PageHeader
        kicker="── History"
        title="Trade journal"
        description="Every order that's moved through your book."
      />

      {/* Summary strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/40 rounded-lg overflow-hidden border border-border/40">
        <Summary
          k="Total PnL"
          v={
            <span className={totalPnl >= 0 ? "text-success" : "text-danger"}>
              {totalPnl >= 0 ? "+" : "-"}
              {formatINR(Math.abs(totalPnl))}
            </span>
          }
        />
        <Summary k="Trades" v={trades.length.toString()} />
        <Summary k="Win / Loss" v={`${wins} / ${losses}`} />
        <Summary
          k="Win rate"
          v={`${((wins / (wins + losses || 1)) * 100).toFixed(1)}%`}
        />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-1 p-0.5 rounded-md border border-border/60 bg-card/40 w-fit">
        {(["ALL", "OPEN", "CLOSED", "WIN", "LOSS"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-3 h-8 rounded text-xs font-mono transition-colors",
              filter === f ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border/60 bg-card/40 overflow-hidden">
        <div className="grid grid-cols-[1.1fr_80px_70px_80px_1fr_1fr_1fr_110px_130px] gap-4 px-5 py-3 border-b border-border/60 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          <div>Symbol · Product</div>
          <div>Side</div>
          <div className="text-right">Qty</div>
          <div>Status</div>
          <div>Entry</div>
          <div>Exit</div>
          <div className="text-right">PnL</div>
          <div className="text-right">Return</div>
          <div className="text-right">Opened</div>
        </div>
        <div className="divide-y divide-border/40">
          {filtered.map((t) => (
            <Row key={t.id} t={t} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Summary({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="bg-background p-5">
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{k}</div>
      <div className="mt-2 font-display text-3xl tabular tracking-tight">{v}</div>
    </div>
  );
}

function Row({ t }: { t: Trade }) {
  const ret = t.exit ? ((t.exit - t.entry) / t.entry) * 100 * (t.side === "BUY" ? 1 : -1) : 0;

  return (
    <div className="grid grid-cols-[1.1fr_80px_70px_80px_1fr_1fr_1fr_110px_130px] gap-4 px-5 py-3.5 items-center text-sm hover:bg-card/40 transition-colors">
      <div>
        <div className="font-medium">{t.symbol}</div>
        <div className="text-[11px] text-muted-foreground font-mono">{t.product} · {t.id}</div>
      </div>
      <div>
        <span
          className={cn(
            "text-[10px] font-mono px-1.5 py-0.5 rounded",
            t.side === "BUY" ? "bg-success/15 text-success" : "bg-danger/15 text-danger"
          )}
        >
          {t.side}
        </span>
      </div>
      <div className="text-right font-mono tabular text-xs">{t.qty}</div>
      <div>
        <Badge
          variant={t.status === "OPEN" ? "default" : "secondary"}
          className="font-mono text-[10px]"
        >
          {t.status}
        </Badge>
      </div>
      <div className="font-mono tabular text-xs">{formatINR(t.entry)}</div>
      <div className="font-mono tabular text-xs">{t.exit ? formatINR(t.exit) : "—"}</div>
      <div
        className={cn(
          "text-right font-mono tabular text-xs",
          t.pnl >= 0 ? "text-success" : "text-danger"
        )}
      >
        {t.pnl >= 0 ? "+" : "-"}
        {formatINR(Math.abs(t.pnl))}
      </div>
      <div
        className={cn(
          "text-right font-mono tabular text-xs",
          ret >= 0 ? "text-success" : "text-danger"
        )}
      >
        {ret >= 0 ? "+" : ""}
        {ret.toFixed(2)}%
      </div>
      <div className="text-right text-[11px] font-mono text-muted-foreground tabular">
        {formatDateTime(t.openedAt)}
      </div>
    </div>
  );
}
