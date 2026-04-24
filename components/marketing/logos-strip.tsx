export function LogosStrip() {
  const names = ["NSE", "BSE", "MCX", "Zerodha", "Upstox", "Angel One", "Fyers", "Groww"];
  return (
    <section className="border-y border-border/40 bg-card/20">
      <div className="container py-10">
        <p className="text-center text-xs uppercase tracking-[0.22em] text-muted-foreground/70 mb-6">
          Data feeds · Broker integrations
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {names.map((n) => (
            <span
              key={n}
              className="text-base md:text-lg font-mono tracking-wider text-muted-foreground/60 hover:text-foreground transition-colors"
            >
              {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
