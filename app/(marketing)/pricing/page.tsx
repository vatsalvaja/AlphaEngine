"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Minus, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Basic",
    tagline: "For getting started",
    monthly: 0,
    yearly: 0,
    features: [
      "Up to 5 tracked symbols",
      "Paper-trading only",
      "3 community strategies",
      "Daily signal digest",
      "Community support",
    ],
    cta: "Start free",
    href: "/signup",
  },
  {
    name: "Pro",
    tagline: "For serious operators",
    monthly: 2499,
    yearly: 1999,
    highlight: true,
    features: [
      "Unlimited tracked symbols",
      "Live trading via broker APIs",
      "Full strategy library access",
      "Realtime signals + alerts",
      "Advanced risk engine",
      "Priority email support",
    ],
    cta: "Start 7-day trial",
    href: "/signup",
  },
  {
    name: "Enterprise",
    tagline: "For teams & prop desks",
    monthly: null,
    yearly: null,
    features: [
      "Everything in Pro",
      "Multi-account orchestration",
      "Dedicated infrastructure",
      "Custom strategy development",
      "White-glove onboarding",
      "SLA + dedicated slack",
    ],
    cta: "Talk to sales",
    href: "/contact",
  },
];

const compare: { feature: string; basic: boolean | string; pro: boolean | string; ent: boolean | string }[] = [
  { feature: "Live trading", basic: false, pro: true, ent: true },
  { feature: "Paper trading", basic: true, pro: true, ent: true },
  { feature: "Tracked symbols", basic: "5", pro: "Unlimited", ent: "Unlimited" },
  { feature: "Strategy library", basic: "3", pro: "Full", ent: "Full + custom" },
  { feature: "Risk engine", basic: "Basic", pro: "Advanced", ent: "Advanced + custom" },
  { feature: "Realtime alerts", basic: false, pro: true, ent: true },
  { feature: "Backtest compute", basic: "1 hour/day", pro: "Unlimited", ent: "Dedicated" },
  { feature: "Broker connections", basic: "1", pro: "Up to 3", ent: "Unlimited" },
  { feature: "Support", basic: "Community", pro: "Priority email", ent: "Dedicated" },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(true);

  return (
    <>
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-mesh opacity-60" />
        <div className="container relative text-center max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-primary mb-6">
            ── Pricing
          </p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.98] tracking-tight text-balance">
            Priced like infrastructure,
            <br />
            <span className="italic text-muted-foreground/80">not like SaaS.</span>
          </h1>
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
            One flat fee. No per-trade charges. No data vendor markups. Cancel any time.
          </p>

          {/* toggle */}
          <div className="mt-10 inline-flex items-center gap-4 p-1 rounded-full border border-border/60 bg-card/40">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "relative px-5 py-1.5 rounded-full text-sm transition-colors",
                !yearly ? "text-primary-foreground" : "text-muted-foreground"
              )}
            >
              {!yearly && (
                <motion.div
                  layoutId="bill"
                  className="absolute inset-0 bg-primary rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative">Monthly</span>
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "relative px-5 py-1.5 rounded-full text-sm transition-colors flex items-center gap-2",
                yearly ? "text-primary-foreground" : "text-muted-foreground"
              )}
            >
              {yearly && (
                <motion.div
                  layoutId="bill"
                  className="absolute inset-0 bg-primary rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <span className="relative">Yearly</span>
              <span className="relative text-[10px] font-mono bg-black/20 px-1.5 py-0.5 rounded">
                −20%
              </span>
            </button>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-3 gap-5">
            {plans.map((p) => {
              const price =
                p.monthly === null ? null : yearly ? p.yearly : p.monthly;
              return (
                <div
                  key={p.name}
                  className={cn(
                    "relative rounded-2xl border p-8 flex flex-col",
                    p.highlight
                      ? "border-primary/40 bg-card/60 shadow-[0_40px_80px_-20px_rgba(217,255,79,0.15)]"
                      : "border-border/60 bg-card/30"
                  )}
                >
                  {p.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                      <Sparkles className="h-3 w-3" />
                      Most popular
                    </div>
                  )}

                  <div>
                    <h3 className="font-display text-3xl">{p.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{p.tagline}</p>
                  </div>

                  <div className="mt-8">
                    {price === null ? (
                      <div className="font-display text-5xl tabular">Custom</div>
                    ) : price === 0 ? (
                      <div>
                        <span className="font-display text-5xl tabular">Free</span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl text-muted-foreground">₹</span>
                        <span className="font-display text-5xl tabular">
                          {price.toLocaleString("en-IN")}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          /mo{yearly ? " · billed yearly" : ""}
                        </span>
                      </div>
                    )}
                  </div>

                  <ul className="mt-8 space-y-3 flex-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={cn(
                            "h-4 w-4 mt-0.5 shrink-0",
                            p.highlight ? "text-primary" : "text-muted-foreground"
                          )}
                          strokeWidth={2.5}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    size="lg"
                    variant={p.highlight ? "default" : "outline"}
                    className={cn("mt-8 w-full", p.highlight && "shine")}
                  >
                    <Link href={p.href}>{p.cta}</Link>
                  </Button>
                </div>
              );
            })}
          </div>

          {/* comparison */}
          <div className="mt-24">
            <h2 className="font-display text-3xl md:text-4xl tracking-tight text-center mb-10">
              Full feature comparison
            </h2>
            <div className="rounded-xl border border-border/60 bg-card/30 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/60 bg-card/40">
                    <th className="text-left px-6 py-4 font-medium text-muted-foreground uppercase text-xs tracking-wider">
                      Feature
                    </th>
                    <th className="text-center px-6 py-4 font-medium uppercase text-xs tracking-wider">Basic</th>
                    <th className="text-center px-6 py-4 font-medium uppercase text-xs tracking-wider text-primary">
                      Pro
                    </th>
                    <th className="text-center px-6 py-4 font-medium uppercase text-xs tracking-wider">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {compare.map((row, i) => (
                    <tr
                      key={row.feature}
                      className={cn(
                        "border-b border-border/30 last:border-0",
                        i % 2 === 0 && "bg-background/40"
                      )}
                    >
                      <td className="px-6 py-3.5">{row.feature}</td>
                      {[row.basic, row.pro, row.ent].map((v, idx) => (
                        <td key={idx} className="text-center px-6 py-3.5">
                          {typeof v === "boolean" ? (
                            v ? (
                              <Check className="h-4 w-4 text-success inline" />
                            ) : (
                              <Minus className="h-4 w-4 text-muted-foreground/40 inline" />
                            )
                          ) : (
                            <span
                              className={cn(
                                "text-xs font-mono",
                                idx === 1 && "text-primary"
                              )}
                            >
                              {v}
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
