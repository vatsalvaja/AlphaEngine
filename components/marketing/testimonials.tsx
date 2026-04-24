"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const quotes = [
  {
    q: "I replaced three browser tabs and a spreadsheet with AlphaEngine. The signal quality on BANKNIFTY alone has been worth the switch.",
    a: "Aarav Mehta",
    r: "Prop trader · Mumbai",
    avatarColor: "from-amber-300/30 to-amber-400/5",
  },
  {
    q: "The risk engine is the real product. I've never had this much confidence flipping a strategy from paper to live.",
    a: "Ishita Venkat",
    r: "Quant dev · Bengaluru",
    avatarColor: "from-lime-300/30 to-lime-400/5",
  },
  {
    q: "Dense where it needs to be, quiet where it doesn't. It finally feels like a terminal built for the NSE tape.",
    a: "Karan Shetty",
    r: "Systematic trader · Pune",
    avatarColor: "from-cyan-300/30 to-cyan-400/5",
  },
  {
    q: "Backtests ship straight to live with zero rewiring. The execution parity is the cleanest I've used on any retail platform.",
    a: "Nivedita Rao",
    r: "Options desk · Hyderabad",
    avatarColor: "from-fuchsia-300/30 to-fuchsia-400/5",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-primary mb-4">
            ── Operators
          </p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02] tracking-tight">
            Trusted by traders
            <br />
            <span className="italic text-muted-foreground/80">who keep score.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {quotes.map((q, i) => (
            <motion.div
              key={q.a}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className={cn(
                "group relative rounded-xl border border-border/60 bg-card/40 backdrop-blur-sm p-8",
                "hover:border-border transition-colors"
              )}
            >
              <div className="absolute top-6 right-8 text-6xl font-display leading-none text-primary/30 select-none">
                "
              </div>
              <p className="relative font-display text-xl md:text-2xl leading-snug tracking-tight text-foreground/90 text-balance">
                {q.q}
              </p>
              <div className="mt-8 flex items-center gap-3 pt-6 border-t border-border/50">
                <div
                  className={cn(
                    "h-10 w-10 rounded-full bg-gradient-to-br border border-border/60",
                    q.avatarColor
                  )}
                />
                <div>
                  <div className="text-sm font-medium">{q.a}</div>
                  <div className="text-xs text-muted-foreground">{q.r}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
