"use client";
import Link from "next/link";
import { ArrowUpRight, Wallet, TrendingUp, Activity, Target } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { StatCard } from "@/components/app/stat-card";
import { AnimatedCounter } from "@/components/app/animated-counter";
import { Button } from "@/components/ui/button";
import { PnlChart } from "@/features/dashboard/pnl-chart";
import { MarketStatusCard } from "@/features/dashboard/market-status-card";
import { Watchlist } from "@/features/dashboard/watchlist";
import { useMarketStore } from "@/store/market";
import { formatINR, cn } from "@/lib/utils";

export default function DashboardPage() {
  const trades = useMarketStore((s) => s.trades);
  const signals = useMarketStore((s) => s.signals);

  const openTrades = trades.filter((t) => t.status === "OPEN");
  const closedTrades = trades.filter((t) => t.status === "CLOSED");
  const winners = closedTrades.filter((t) => t.pnl > 0).length;
  const winRate = closedTrades.length ? (winners / closedTrades.length) * 100 : 0;
  const dayPnl = trades.reduce((acc, t) => acc + t.pnl, 0);
  const portfolioValue = 12_48_540 + dayPnl;

  return (
    <div className="p-6 md:p-8 space-y-8">
      <PageHeader
        kicker="── Workspace"
        title="Good morning, Rohan."
        description="Here's what's moving in your book today."
        actions={
          <Button asChild className="shine">
            <Link href="/app/terminal">
              Open terminal
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        }
      />

      {/* Top stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Portfolio Value"
          value={
            <span>
              <span className="text-2xl mr-1">₹</span>
              <AnimatedCounter
                value={portfolioValue}
                format={(v) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(v)}
              />
            </span>
          }
          delta={+((dayPnl / portfolioValue) * 100).toFixed(2)}
          sub={formatINR(portfolioValue, { decimals: 0 })}
          tone="neutral"
        >
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Wallet className="h-3 w-3" /> Unrealised + realised
          </div>
        </StatCard>

        <StatCard
          label="Day PnL"
          value={
            <span className={cn(dayPnl >= 0 ? "text-success" : "text-danger")}>
              {dayPnl >= 0 ? "+" : "-"}₹
              <AnimatedCounter
                value={Math.abs(dayPnl)}
                format={(v) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(v)}
              />
            </span>
          }
          delta={+((dayPnl / portfolioValue) * 100).toFixed(2)}
          tone={dayPnl >= 0 ? "positive" : "negative"}
        >
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <TrendingUp className="h-3 w-3" /> Realised + MTM
          </div>
        </StatCard>

        <StatCard
          label="Open Positions"
          value={<AnimatedCounter value={openTrades.length} format={(v) => Math.round(v).toString()} />}
          sub={`${trades.length} total · ${closedTrades.length} closed`}
          tone="neutral"
        >
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Activity className="h-3 w-3" /> {signals.filter((s) => s.status === "ACTIVE").length} active signals
          </div>
        </StatCard>

        <StatCard
          label="Win Rate (30d)"
          value={
            <span>
              <AnimatedCounter value={winRate} format={(v) => v.toFixed(1)} />
              <span className="text-xl text-muted-foreground">%</span>
            </span>
          }
          sub={`${winners} of ${closedTrades.length} trades`}
          tone={winRate >= 50 ? "positive" : "negative"}
          delta={+(winRate - 50).toFixed(1)}
        >
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Target className="h-3 w-3" /> Across all strategies
          </div>
        </StatCard>
      </div>

      {/* Chart + right column */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
        <div className="rounded-xl border border-border/60 bg-card/40 overflow-hidden">
          <div className="px-6 py-4 border-b border-border/60 flex items-center justify-between">
            <div>
              <h3 className="font-medium text-sm">Equity curve · 30 days</h3>
              <p className="text-xs text-muted-foreground">Aggregate PnL across all strategies</p>
            </div>
            <div className="flex gap-1 text-[10px] font-mono">
              {["1D", "1W", "1M", "3M", "YTD"].map((t, i) => (
                <button
                  key={t}
                  className={cn(
                    "px-2 py-1 rounded transition-colors",
                    i === 2 ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="p-4">
            <PnlChart />
          </div>
          <div className="grid grid-cols-4 border-t border-border/60 divide-x divide-border/60 text-xs">
            <Stat k="Sharpe" v="1.84" />
            <Stat k="Max DD" v="-2.4%" neg />
            <Stat k="Trades" v={`${closedTrades.length}`} />
            <Stat k="Avg R:R" v="1.6" pos />
          </div>
        </div>

        <MarketStatusCard />
      </div>

      {/* Watchlist + recent signals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Watchlist />
        <RecentSignals />
      </div>
    </div>
  );
}

function Stat({ k, v, pos, neg }: { k: string; v: string; pos?: boolean; neg?: boolean }) {
  return (
    <div className="px-5 py-4">
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{k}</div>
      <div
        className={cn(
          "mt-1 font-mono tabular text-base",
          pos && "text-success",
          neg && "text-danger"
        )}
      >
        {v}
      </div>
    </div>
  );
}

function RecentSignals() {
  const signals = useMarketStore((s) => s.signals);
  const recent = signals.slice(0, 6);
  return (
    <div className="rounded-xl border border-border/60 bg-card/40 overflow-hidden">
      <div className="px-5 py-4 border-b border-border/60 flex items-center justify-between">
        <div>
          <h3 className="font-medium text-sm">Recent signals</h3>
          <p className="text-xs text-muted-foreground">Live from the strategy engine</p>
        </div>
        <Link href="/app/signals" className="text-xs text-primary hover:text-primary/80">
          View all →
        </Link>
      </div>
      <div className="divide-y divide-border/40">
        {recent.map((s) => (
          <div key={s.id} className="px-5 py-3 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{s.symbol}</span>
                <span
                  className={cn(
                    "text-[10px] font-mono px-1.5 py-0.5 rounded",
                    s.side === "BUY" ? "bg-success/15 text-success" : "bg-danger/15 text-danger"
                  )}
                >
                  {s.side}
                </span>
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5 font-mono">{s.strategy}</div>
            </div>
            <div className="text-right">
              <div className="text-xs font-mono tabular">₹{s.entry.toFixed(2)}</div>
              <div className="text-[11px] text-primary font-mono">{s.confidence}% conf</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
