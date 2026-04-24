import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "About · AlphaEngine" };

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 hero-mesh opacity-60" />
        <div className="container relative max-w-4xl">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-primary mb-6">
            ── About AlphaEngine
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-[84px] leading-[0.98] tracking-tight text-balance">
            Retail traders deserve
            <br />
            <span className="italic text-muted-foreground/80">institutional tooling.</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
            AlphaEngine exists because the gap between a hedge-fund dealing room and an NSE retail terminal is too
            wide — and it doesn't need to be. We're building the execution, signal, and risk layer the Indian
            markets should have had a decade ago.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 border-t border-border/40">
        <div className="container grid md:grid-cols-3 gap-12 max-w-6xl">
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-primary mb-3">Vision</div>
            <h3 className="font-display text-3xl mb-4">Democratise edge.</h3>
            <p className="text-muted-foreground leading-relaxed">
              Every retail trader should have access to the same execution quality, signal research, and risk
              primitives that prop desks take for granted.
            </p>
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-primary mb-3">Mission</div>
            <h3 className="font-display text-3xl mb-4">Fewer feelings, more data.</h3>
            <p className="text-muted-foreground leading-relaxed">
              We replace gut-call workflows with codified, testable strategies — and the guardrails to run them
              without blowing up a book.
            </p>
          </div>
          <div>
            <div className="text-xs font-mono uppercase tracking-[0.18em] text-primary mb-3">Principles</div>
            <h3 className="font-display text-3xl mb-4">Boring where it matters.</h3>
            <p className="text-muted-foreground leading-relaxed">
              Execution parity between paper and live. Auditable fills. Risk limits you can't override on a whim.
              Boring is how you survive decades.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 border-t border-border/40">
        <div className="container max-w-5xl">
          <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-12 max-w-3xl">
            Why <span className="text-gradient-brand">AlphaEngine</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-px bg-border/60 rounded-xl overflow-hidden border border-border/60">
            {[
              {
                t: "Built in Bengaluru, for Dalal Street",
                d: "Indices, Nifty options, banking names — we obsess about the Indian tape, not S&P 500 demos.",
              },
              {
                t: "Paper = Live",
                d: "Strategies run on identical code paths. What you backtest is literally what fires on live.",
              },
              {
                t: "Risk-first architecture",
                d: "The risk engine is load-bearing, not an afterthought. Kill-switches are a product surface.",
              },
              {
                t: "Broker-neutral by design",
                d: "Swap Zerodha for Upstox for Fyers without rewriting a single strategy file.",
              },
            ].map((item) => (
              <div key={item.t} className="bg-background p-8">
                <h4 className="font-display text-2xl mb-3">{item.t}</h4>
                <p className="text-muted-foreground leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-28">
        <div className="container text-center max-w-2xl">
          <h3 className="font-display text-4xl md:text-5xl tracking-tight">
            Want to trade <span className="italic text-muted-foreground/80">with us?</span>
          </h3>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button asChild size="xl" className="shine">
              <Link href="/signup">
                Start free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl">
              <Link href="/contact">Talk to us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
