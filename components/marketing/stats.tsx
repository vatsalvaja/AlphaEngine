const stats = [
  { n: "2.4M+", l: "Signals fired" },
  { n: "18,000+", l: "Active operators" },
  { n: "₹840Cr", l: "Daily volume routed" },
  { n: "99.98%", l: "Platform uptime" },
];

export function Stats() {
  return (
    <section className="border-y border-border/40 bg-gradient-to-b from-background via-card/20 to-background">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/40 rounded-lg overflow-hidden border border-border/40">
          {stats.map((s) => (
            <div key={s.l} className="bg-background p-8 text-center">
              <div className="font-display text-4xl md:text-5xl tabular tracking-tight">
                {s.n}
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
