"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, LineChart, Radio, History, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/app", label: "Dash", icon: LayoutDashboard },
  { href: "/app/terminal", label: "Term", icon: LineChart },
  { href: "/app/signals", label: "Signals", icon: Radio },
  { href: "/app/trades", label: "Trades", icon: History },
  { href: "/app/settings", label: "More", icon: Settings },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="grid grid-cols-5">
        {items.map((i) => {
          const active = pathname === i.href;
          return (
            <Link
              key={i.href}
              href={i.href}
              className={cn(
                "flex flex-col items-center gap-1 py-3 transition-colors",
                active ? "text-primary" : "text-muted-foreground"
              )}
            >
              <i.icon className="h-4 w-4" />
              <span className="text-[10px] font-mono">{i.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
