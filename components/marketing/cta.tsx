import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/40 p-10 md:p-20 text-center">
          {/* mesh bg */}
          <div className="absolute inset-0 hero-mesh" />
          <div className="absolute inset-0 grid-bg opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
          {/* corner marks */}
          <Corner className="top-4 left-4" />
          <Corner className="top-4 right-4 rotate-90" />
          <Corner className="bottom-4 left-4 -rotate-90" />
          <Corner className="bottom-4 right-4 rotate-180" />

          <div className="relative">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-primary mb-6">
              ── Ready when you are
            </p>
            <h2 className="font-display text-5xl md:text-7xl leading-[1.02] tracking-tight text-balance max-w-3xl mx-auto">
              Stop trading <span className="italic text-muted-foreground/80">reactively.</span>
              <br />
              Start trading <span className="text-gradient-brand">systematically.</span>
            </h2>
            <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
              Seven-day free trial. No broker connection required to explore.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button asChild size="xl" className="shine group">
                <Link href="/signup">
                  Start free
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="xl">
                <Link href="/pricing">See plans →</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Corner({ className }: { className?: string }) {
  return (
    <div className={`absolute h-4 w-4 ${className}`}>
      <div className="absolute top-0 left-0 h-full w-px bg-primary/60" />
      <div className="absolute top-0 left-0 h-px w-full bg-primary/60" />
    </div>
  );
}
