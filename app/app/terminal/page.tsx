"use client";
import dynamic from "next/dynamic";
import { useMemo } from "react";
import { cn, formatINR } from "@/lib/utils";
import { useMarketStore } from "@/store/market";
import { getInstrument } from "@/lib/market";
import { SymbolSelect } from "@/features/terminal/symbol-select";
import { TimeframeTabs } from "@/features/terminal/timeframe-tabs";
import { OrderPanel } from "@/features/terminal/order-panel";
import { Skeleton } from "@/components/ui/skeleton";

const CandlestickChart = dynamic(
  () => import("@/features/terminal/candlestick-chart").then((m) => m.CandlestickChart),
  {
    ssr: false,
    loading: () => <Skeleton className="w-full h-[420px]" />,
  }
);

export default function TerminalPage() {
  const activeSymbol = useMarketStore((s) => s.activeSymbol);
  const tf = useMarketStore((s) => s.timeframe);
  const ensureCandles = useMarketStore((s) => s.ensureCandles);
  const lastPrice = useMarketStore((s) => s.lastPrice[activeSymbol]);
  const dayChange = useMarketStore((s) => s.dayChange[activeSymbol]);
  const signals = useMarketStore((s) => s.signals);

  const inst = getInstrument(activeSymbol);
  const candles = useMemo(() => ensureCandles(activeSymbol, tf), [activeSymbol, tf, ensureCandles]);
  const price = lastPrice ?? inst?.basePrice ?? 0;
  const change = dayChange ?? 0;
  const symbolSignals = signals.filter((s) => s.symbol === activeSymbol);

  return (
    <div className="h-[calc(100vh-3.5rem)] grid grid-cols-1 lg:grid-cols-[1fr_340px]">
      {/* Chart column */}
      <div className="flex flex-col min-w-0 border-r border-border/60">
        {/* Header */}
        <div className="border-b border-border/60 px-6 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start md:items-center gap-5">
            <SymbolSelect />
            <div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-2xl md:text-3xl tracking-tight tabular">
                  {formatINR(price, { decimals: 2 })}
                </span>
                <span
                  className={cn(
                    "text-xs font-mono tabular",
                    change >= 0 ? "text-success" : "text-danger"
                  )}
                >
                  {change >= 0 ? "+" : ""}
                  {change.toFixed(2)}%
                </span>
              </div>
              <div className="text-[11px] text-muted-foreground font-mono">
                {inst?.name} · {inst?.sector}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <TimeframeTabs />
          </div>
        </div>

        {/* Chart */}
        <div className="flex-1 p-2 bg-background/40">
          <CandlestickChart candles={candles} signals={symbolSignals} />
        </div>

        {/* Bottom stat strip */}
        <div className="grid grid-cols-2 md:grid-cols-5 border-t border-border/60 divide-x divide-border/60 text-xs">
          <MiniStat k="Open" v={formatINR(candles.at(-1)?.open ?? price)} />
          <MiniStat k="High" v={formatINR(Math.max(...candles.slice(-24).map((c) => c.high)))} positive />
          <MiniStat k="Low" v={formatINR(Math.min(...candles.slice(-24).map((c) => c.low)))} negative />
          <MiniStat k="Close" v={formatINR(candles.at(-1)?.close ?? price)} />
          <MiniStat k="Volume" v={new Intl.NumberFormat("en-IN", { notation: "compact" }).format(candles.at(-1)?.volume ?? 0)} />
        </div>
      </div>

      {/* Order panel */}
      <aside className="border-t lg:border-t-0 bg-background/60">
        <div className="h-full flex flex-col">
          <div className="px-4 py-3 border-b border-border/60">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium">Order ticket</div>
              <span className="text-[10px] font-mono text-muted-foreground">
                {activeSymbol}
              </span>
            </div>
          </div>
          <div className="flex-1 min-h-0">
            <OrderPanel />
          </div>
        </div>
      </aside>
    </div>
  );
}

function MiniStat({
  k,
  v,
  positive,
  negative,
}: {
  k: string;
  v: React.ReactNode;
  positive?: boolean;
  negative?: boolean;
}) {
  return (
    <div className="px-5 py-3">
      <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{k}</div>
      <div
        className={cn(
          "mt-0.5 font-mono tabular text-sm",
          positive && "text-success",
          negative && "text-danger"
        )}
      >
        {v}
      </div>
    </div>
  );
}
