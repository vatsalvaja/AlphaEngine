import Link from "next/link";
import { Logo } from "@/components/brand/logo";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Platform", href: "/" },
      { label: "Pricing", href: "/pricing" },
      { label: "Changelog", href: "/" },
      { label: "Status", href: "/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/" },
      { label: "Press", href: "/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/" },
      { label: "Strategy library", href: "/" },
      { label: "Broker integrations", href: "/" },
      { label: "API reference", href: "/" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Disclosure", href: "/" },
      { label: "Terms", href: "/" },
      { label: "Privacy", href: "/" },
      { label: "Risk", href: "/" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border/60">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div className="max-w-xs space-y-4">
            <Logo markSize={32} />
            <p className="text-sm text-muted-foreground leading-relaxed">
              Institutional-grade algorithmic trading for the modern Indian retail operator. Signals, strategies, and
              risk — engineered.
            </p>
            <p className="text-xs text-muted-foreground/70 tabular">
              NSE · BSE · MCX
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground/70 mb-4">
                {col.title}
              </div>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-border/40 pt-6">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} AlphaEngine Technologies Pvt. Ltd. · Investments in securities markets are
            subject to market risks.
          </p>
          <p className="text-xs text-muted-foreground/60 font-mono">
            Built in Bengaluru · v1.0.0
          </p>
        </div>
      </div>
    </footer>
  );
}
