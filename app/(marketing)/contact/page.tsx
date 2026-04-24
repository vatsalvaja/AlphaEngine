"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Message received", { description: "We'll reply within one business day." });
      (e.target as HTMLFormElement).reset();
    }, 900);
  }

  return (
    <section className="relative pt-24 pb-24 md:pt-32 overflow-hidden">
      <div className="absolute inset-0 hero-mesh opacity-50" />
      <div className="container relative max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-primary mb-6">
            ── Contact
          </p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.98] tracking-tight text-balance">
            Talk to us about
            <br />
            <span className="italic text-muted-foreground/80">your trading stack.</span>
          </h1>
          <p className="mt-6 text-muted-foreground max-w-xl text-lg leading-relaxed">
            Whether you run a single PMS or a fund of twenty — we'd love to hear what you're building.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-[1.3fr_1fr] gap-10 md:gap-16">
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-border/60 bg-card/40 p-8 md:p-10 space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" required placeholder="Rohan Sharma" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required placeholder="you@desk.com" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company / Desk</Label>
              <Input id="company" placeholder="Optional" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">What's on your mind?</Label>
              <textarea
                id="message"
                required
                rows={5}
                className="flex w-full rounded-md border border-input bg-background/40 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="Tell us about your setup — strategies, broker, AUM, anything."
              />
            </div>
            <div className="flex items-center justify-between pt-2">
              <p className="text-xs text-muted-foreground">
                We typically reply within a day.
              </p>
              <Button type="submit" size="lg" disabled={loading} className="shine">
                {loading ? "Sending…" : "Send message"}
              </Button>
            </div>
          </form>

          <div className="space-y-6">
            <div className="rounded-xl border border-border/60 bg-card/40 p-6">
              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-md border border-primary/30 bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-1">
                    Email
                  </div>
                  <a
                    href="mailto:hello@alphaengine.in"
                    className="text-sm hover:text-primary transition-colors"
                  >
                    hello@alphaengine.in
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-card/40 p-6">
              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-md border border-primary/30 bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-1">
                    Phone
                  </div>
                  <span className="text-sm font-mono">+91 80 4567 8900</span>
                  <div className="text-xs text-muted-foreground mt-1">Mon–Fri · 09:00–18:00 IST</div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border/60 bg-card/40 p-6">
              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-md border border-primary/30 bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-1">
                    Office
                  </div>
                  <p className="text-sm leading-relaxed">
                    Indiranagar 100ft Road
                    <br />
                    Bengaluru, Karnataka 560038
                    <br />
                    India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
