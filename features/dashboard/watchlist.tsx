"use client";
import { useEffect, useRef } from "react";
import { cn, formatINR } from "@/lib/utils";
import { INSTRUMENTS } from "@/lib/market";
import { useMarketStore } from "@/store/market";

export function Watchlist() {
  const lastPrice = useMarketStore((s) => s.lastPrice);
  const dayChange = useMarketStore((s) => s.dayChange);

  return (
    <div className="rounded-xl border border-border/60 bg-card/40 overflow-hidden">
      <div className="px-5 py-4 border-b border-border/60 flex items-center justify-between">
        <div>
          <h3 className="font-medium text-sm">Watchlist</h3>
          <p className="text-xs text-muted-foreground">{INSTRUMENTS.length} instruments · live</p>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
          NSE · BSE
        </span>
      </div>
      <div className="divide-y divide-border/40">
        {INSTRUMENTS.map((inst) => (
          <Row
            key={inst.symbol}
            symbol={inst.symbol}
            name={inst.name}
            price={lastPrice[inst.symbol] ?? inst.basePrice}
            change={dayChange[inst.symbol] ?? 0}
          />
        ))}
      </div>
    </div>
  );
}

function Row({
  symbol,
  name,
  price,
  change,
}: {
  symbol: string;
  name: string;
  price: number;
  change: number;
}) {
  const prev = useRef(price);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prev.current !== price && ref.current) {
      const up = price > prev.current;
      ref.current.classList.remove("tick-up", "tick-down");
      // reflow
      void ref.current.offsetWidth;
      ref.current.classList.add(up ? "tick-up" : "tick-down");
    }
    prev.current = price;
  }, [price]);

  const positive = change >= 0;

  return (
    <div ref={ref} className="px-5 py-3 flex items-center justify-between hover:bg-card/40 transition-colors">
      <div>
        <div className="text-sm font-medium">{symbol}</div>
        <div className="text-[11px] text-muted-foreground truncate max-w-[180px]">{name}</div>
      </div>
      <div className="text-right">
        <div className="text-sm font-mono tabular">{formatINR(price, { decimals: 2 })}</div>
        <div
          className={cn(
            "text-[11px] font-mono tabular",
            positive ? "text-success" : "text-danger"
          )}
        >
          {positive ? "+" : ""}
          {change.toFixed(2)}%
        </div>
      </div>
    </div>
  );
}
