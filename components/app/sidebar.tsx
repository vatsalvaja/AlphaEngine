"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, LineChart, Radio, History, Settings, LifeBuoy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";

const primary = [
  { href: "/app", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/terminal", label: "Terminal", icon: LineChart },
  { href: "/app/signals", label: "Signals", icon: Radio },
  { href: "/app/trades", label: "Trades", icon: History },
];

const secondary = [
  { href: "/app/settings", label: "Settings", icon: Settings },
  { href: "/contact", label: "Support", icon: LifeBuoy },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-[240px] shrink-0 border-r border-border/60 bg-background flex-col">
      <div className="h-14 flex items-center px-5 border-b border-border/60">
        <Link href="/app"><Logo markSize={26} /></Link>
      </div>

      <nav className="flex-1 p-3 space-y-0.5">
        <div className="px-2 pt-2 pb-1.5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
          Workspace
        </div>
        {primary.map((item) => (
          <NavItem
            key={item.href}
            href={item.href}
            label={item.label}
            Icon={item.icon}
            active={pathname === item.href}
          />
        ))}

        <div className="px-2 pt-6 pb-1.5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
          Account
        </div>
        {secondary.map((item) => (
          <NavItem
            key={item.href}
            href={item.href}
            label={item.label}
            Icon={item.icon}
            active={pathname === item.href}
          />
        ))}
      </nav>

      <div className="p-3 border-t border-border/60">
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
          <p className="text-xs font-medium mb-1">Pro trial · 6 days left</p>
          <p className="text-[11px] text-muted-foreground leading-snug mb-3">
            Unlock unlimited backtest compute and live execution.
          </p>
          <Link
            href="/pricing"
            className="text-[11px] font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Upgrade plan →
          </Link>
        </div>
      </div>
    </aside>
  );
}

function NavItem({
  href,
  label,
  Icon,
  active,
}: {
  href: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "relative flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
        active
          ? "bg-card/80 text-foreground"
          : "text-muted-foreground hover:bg-card/40 hover:text-foreground"
      )}
    >
      {active && (
        <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-primary" />
      )}
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}
