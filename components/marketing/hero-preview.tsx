"use client";
import { ArrowUpRight, TrendingUp, TrendingDown, Sparkles } from "lucide-react";
import { cn, formatINR } from "@/lib/utils";

const tickers = [
  { s: "RELIANCE", p: 2847.5, c: +1.24 },
  { s: "TCS", p: 4156.3, c: -0.42 },
  { s: "INFY", p: 1892.75, c: +0.88 },
  { s: "HDFCBANK", p: 1678.4, c: +0.31 },
  { s: "NIFTY 50", p: 24135.8, c: +0.56 },
  { s: "BANKNIFTY", p: 52847.25, c: -0.19 },
  { s: "RELIANCE", p: 2847.5, c: +1.24 },
  { s: "TCS", p: 4156.3, c: -0.42 },
  { s: "INFY", p: 1892.75, c: +0.88 },
  { s: "HDFCBANK", p: 1678.4, c: +0.31 },
];

export function HeroPreview() {
  return (
    <div className="relative mx-auto max-w-6xl">
      {/* glow */}
      <div className="absolute -inset-x-20 -top-10 bottom-0 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent blur-3xl -z-10" />

      <div className="glass-strong rounded-2xl overflow-hidden ring-1 ring-white/5 shadow-[0_50px_120px_-20px_rgba(0,0,0,0.6)]">
        {/* top chrome */}
        <div className="flex items-center justify-between border-b border-white/5 px-4 py-3 bg-black/30">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/60" />
              <div className="h-2.5 w-2.5 rounded-full bg-green-400/60" />
            </div>
            <span className="ml-4 text-xs text-muted-foreground font-mono">alphaengine.app/terminal</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-success" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span className="text-success font-mono">LIVE</span>
          </div>
        </div>

        {/* ticker */}
        <div className="relative overflow-hidden border-b border-white/5 bg-black/20 py-2 ticker-mask">
          <div className="flex gap-8 animate-marquee whitespace-nowrap">
            {[...tickers, ...tickers].map((t, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-mono">
                <span className="text-foreground/90">{t.s}</span>
                <span className="text-muted-foreground tabular">{formatINR(t.p, { decimals: 2 })}</span>
                <span
                  className={cn(
                    "tabular",
                    t.c > 0 ? "text-success" : "text-danger"
                  )}
                >
                  {t.c > 0 ? "+" : ""}
                  {t.c.toFixed(2)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* grid body */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px]">
          <div className="p-5 border-b lg:border-b-0 lg:border-r border-white/5">
            <div className="flex items-baseline justify-between mb-4">
              <div>
                <div className="text-xs text-muted-foreground">RELIANCE · NSE</div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-3xl tabular font-medium">₹2,847.50</span>
                  <span className="text-success text-sm tabular font-mono">+₹34.85 (+1.24%)</span>
                </div>
              </div>
              <div className="flex gap-1 text-[10px] font-mono">
                {["1m", "5m", "15m", "1h", "1D"].map((t) => (
                  <div
                    key={t}
                    className={cn(
                      "px-2 py-1 rounded",
                      t === "15m" ? "bg-primary/15 text-primary" : "text-muted-foreground"
                    )}
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>
            <FakeChart />
          </div>

          <div className="p-4 space-y-3 bg-black/20">
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Live signals</div>
            <SignalPill symbol="INFY" side="BUY" entry={1892.75} target={1918.2} conf={87} />
            <SignalPill symbol="HDFCBANK" side="SELL" entry={1678.4} target={1664.1} conf={74} />
            <SignalPill symbol="NIFTY 50" side="BUY" entry={24135.8} target={24310.0} conf={91} />
            <div className="pt-2 mt-3 border-t border-white/5 flex items-center gap-2 text-xs">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-muted-foreground">
                <span className="text-primary font-medium">12 signals</span> today
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SignalPill({
  symbol,
  side,
  entry,
  target,
  conf,
}: {
  symbol: string;
  side: "BUY" | "SELL";
  entry: number;
  target: number;
  conf: number;
}) {
  const buy = side === "BUY";
  return (
    <div className="rounded-lg border border-white/5 bg-card/50 p-3 hover:border-white/10 transition-colors">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium">{symbol}</span>
        <span
          className={cn(
            "text-[10px] font-mono px-1.5 py-0.5 rounded flex items-center gap-1",
            buy ? "bg-success/15 text-success" : "bg-danger/15 text-danger"
          )}
        >
          {buy ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {side}
        </span>
      </div>
      <div className="flex justify-between items-baseline text-[11px] font-mono tabular">
        <span className="text-muted-foreground">
          ₹{entry.toFixed(2)} <ArrowUpRight className="inline h-3 w-3" /> ₹{target.toFixed(2)}
        </span>
        <span className="text-primary">{conf}%</span>
      </div>
    </div>
  );
}

function FakeChart() {
  // static SVG candle preview
  const candles = [
    [0, 1], [0.4, -0.8], [0.2, 1.2], [-0.5, 0.3], [0.8, 1.5], [1.2, 0.4],
    [-0.3, 0.8], [0.5, 1.3], [1.0, 0.8], [0.2, -0.4], [-0.6, 0.3], [0.4, -0.9],
    [-0.2, 0.5], [0.9, 1.4], [1.3, 0.6], [0.7, 1.8], [-0.1, 0.9], [0.6, 1.2],
    [1.1, 0.3], [0.3, -0.5], [-0.7, 0.2], [0.4, 1.0], [0.9, 1.5], [1.2, 0.4],
    [0.6, 1.1], [1.4, 0.8], [0.8, 1.6], [1.6, 0.9], [1.0, 1.8], [1.8, 1.2],
  ];
  const W = 600, H = 220, pad = 12;
  const step = (W - pad * 2) / candles.length;
  let y = H / 2;
  const bars = candles.map((c, i) => {
    const o = y;
    y += c[0] * 6;
    const cl = y;
    const hi = Math.min(o, cl) - Math.abs(c[1]) * 4;
    const lo = Math.max(o, cl) + Math.abs(c[1]) * 4;
    const x = pad + i * step;
    const up = cl <= o;
    return { x, o, cl, hi, lo, up };
  });
  // line path through closes
  const linePath = bars
    .map((b, i) => (i === 0 ? `M ${b.x + step / 2} ${b.cl}` : `L ${b.x + step / 2} ${b.cl}`))
    .join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[220px]" preserveAspectRatio="none">
      <defs>
        <linearGradient id="hp_area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9FF4F" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#D9FF4F" stopOpacity="0" />
        </linearGradient>
        <pattern id="hp_grid" width="40" height="30" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#hp_grid)" />
      {/* candles */}
      {bars.map((b, i) => (
        <g key={i}>
          <line x1={b.x + step / 2} x2={b.x + step / 2} y1={b.hi} y2={b.lo} stroke={b.up ? "#4ADE80" : "#F87171"} strokeWidth="1" opacity="0.6" />
          <rect
            x={b.x + 2}
            y={Math.min(b.o, b.cl)}
            width={step - 4}
            height={Math.max(2, Math.abs(b.cl - b.o))}
            fill={b.up ? "#4ADE80" : "#F87171"}
            opacity="0.85"
            rx="0.5"
          />
        </g>
      ))}
      {/* line over closes */}
      <path d={`${linePath} L ${W - pad} ${H} L ${pad + step / 2} ${H} Z`} fill="url(#hp_area)" />
      <path d={linePath} fill="none" stroke="#D9FF4F" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
