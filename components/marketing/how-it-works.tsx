"use client";
import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    t: "Connect your broker",
    d: "Link Zerodha, Upstox, Angel One or Fyers in under a minute. Read-only to start.",
  },
  {
    n: "02",
    t: "Pick a strategy",
    d: "Choose from the curated library or compose your own in our visual editor.",
  },
  {
    n: "03",
    t: "Paper-trade to build conviction",
    d: "Run in parallel with real market data. See exactly how your book would have moved.",
  },
  {
    n: "04",
    t: "Go live, stay in control",
    d: "Flip to live with a single switch. Risk limits and kill-switches are always one keystroke away.",
  },
];

export function HowItWorks() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      <div className="container relative">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-primary mb-4">
            ── How it works
          </p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02] tracking-tight text-balance">
            From zero to
            <span className="italic text-muted-foreground/80"> systematic,</span>
            <br />
            in four steps.
          </h2>
        </div>

        <div className="relative">
          {/* vertical spine */}
          <div className="absolute left-[17px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/40 via-border to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-16">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`relative grid md:grid-cols-2 gap-8 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-last" : ""
                }`}
              >
                <div
                  className={`pl-12 md:pl-0 ${
                    i % 2 === 0 ? "md:text-right md:pr-20" : "md:pl-20"
                  }`}
                >
                  <span className="font-mono text-5xl md:text-6xl font-light text-primary/80 tabular">
                    {s.n}
                  </span>
                  <h3 className="mt-2 font-display text-2xl md:text-3xl">{s.t}</h3>
                  <p className="mt-3 text-muted-foreground max-w-md md:max-w-none md:inline-block">
                    {s.d}
                  </p>
                </div>
                {/* node */}
                <div className="absolute left-0 top-2 md:left-1/2 md:-translate-x-1/2">
                  <div className="relative h-9 w-9 rounded-full bg-background border border-primary/40 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <div className="absolute inset-0 rounded-full bg-primary/20 blur-md" />
                  </div>
                </div>
                <div className="hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
