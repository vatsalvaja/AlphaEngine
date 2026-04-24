"use client";
import { motion } from "framer-motion";
import { Activity, Brain, Shield, Signal, Gauge, GitBranch } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Signal,
    title: "Smart Signals",
    kicker: "01",
    desc: "Models trained on 15 years of NSE tick data surface setups with explicit entry, stop, target, and confidence.",
    accent: true,
  },
  {
    icon: Brain,
    title: "Strategy Engine",
    kicker: "02",
    desc: "Compose, backtest, and deploy systematic strategies with the same codepath that runs your live book.",
  },
  {
    icon: Shield,
    title: "Risk Management",
    kicker: "03",
    desc: "Hard limits on per-trade, per-symbol, and book-level drawdown. Kill-switches you can actually trust.",
  },
  {
    icon: Activity,
    title: "Real-time Analytics",
    kicker: "04",
    desc: "Sub-second PnL, slippage, and attribution across instruments, strategies, and time-of-day.",
  },
  {
    icon: Gauge,
    title: "Paper → Live",
    kicker: "05",
    desc: "One-click promotion from paper to live with identical execution semantics. No surprises.",
  },
  {
    icon: GitBranch,
    title: "Broker-neutral",
    kicker: "06",
    desc: "Plug into Zerodha, Upstox, Angel One or Fyers — switch without rewriting a single strategy.",
  },
];

export function Features() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-primary mb-4">
            ── What's inside
          </p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02] tracking-tight text-balance">
            Every piece of the
            <span className="italic text-muted-foreground/80"> trading stack,</span>
            <br />
            engineered together.
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border/50 rounded-xl overflow-hidden border border-border/50">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "relative group bg-background p-8 overflow-hidden",
                f.accent && "lg:bg-card"
              )}
            >
              <div
                className={cn(
                  "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                  "bg-[radial-gradient(circle_at_top_right,rgba(217,255,79,0.08),transparent_50%)]"
                )}
              />

              <div className="relative flex items-start justify-between mb-8">
                <div
                  className={cn(
                    "h-10 w-10 rounded-lg border flex items-center justify-center",
                    f.accent
                      ? "border-primary/30 bg-primary/10 text-primary"
                      : "border-border bg-card text-foreground/80"
                  )}
                >
                  <f.icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <span className="font-mono text-xs text-muted-foreground/50 tabular">
                  {f.kicker}
                </span>
              </div>

              <h3 className="relative font-display text-2xl mb-3 tracking-tight">{f.title}</h3>
              <p className="relative text-sm text-muted-foreground leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
