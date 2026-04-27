"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CreditCard,
  LayoutDashboard,
  Menu,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/orders", label: "Transactions", icon: CreditCard },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const pathname = usePathname();

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r admin-divider bg-background/65 backdrop-blur-xl lg:block">
        <SidebarContent pathname={pathname} onNavigate={() => onOpenChange(false)} />
      </aside>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm lg:hidden"
          onClick={() => onOpenChange(false)}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 border-r admin-divider bg-background/90 backdrop-blur-xl transition-transform duration-200 lg:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b admin-divider px-5">
          <Brand />
          <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)} aria-label="Close sidebar">
            <X className="h-4 w-4" />
          </Button>
        </div>
        <SidebarContent pathname={pathname} onNavigate={() => onOpenChange(false)} compactHeader />
      </aside>

      <Button
        variant="ghost"
        size="icon"
        className="admin-panel fixed bottom-4 right-4 z-30 rounded-full lg:hidden"
        onClick={() => onOpenChange(true)}
        aria-label="Open sidebar"
      >
        <Menu className="h-4 w-4" />
      </Button>
    </>
  );
}

function SidebarContent({
  pathname,
  onNavigate,
  compactHeader = false,
}: {
  pathname: string;
  onNavigate: () => void;
  compactHeader?: boolean;
}) {
  return (
    <div className="flex h-full flex-col">
      {!compactHeader && (
        <div className="flex h-16 items-center border-b admin-divider px-5">
          <Brand />
        </div>
      )}

      <div className="px-4 py-5">
        <div className="admin-panel rounded-[1.4rem] p-4">
          <div className="flex items-start gap-3">
            <div className="glow-brand flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">AlphaEngine Admin</p>
              <p className="text-xs text-muted-foreground">Ops, risk, and customer control center</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-primary/10 bg-primary/5 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-primary/90">
            <span>Realtime</span>
            <span>4 regions synced</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition-all",
                active
                  ? "admin-panel text-white shadow-[inset_0_0_0_1px_rgba(217,255,79,0.14)]"
                  : "text-muted-foreground hover:bg-white/[0.03] hover:text-white"
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-xl border border-transparent transition-colors",
                  active ? "bg-primary/10 text-primary" : "bg-white/[0.03] text-muted-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4">
        <div className="admin-panel rounded-[1.4rem] p-4">
          <p className="text-sm font-medium">System status</p>
          <p className="mt-1 text-xs text-muted-foreground">All services nominal. 99.98% uptime this month.</p>
          <div className="mt-4 flex items-center gap-2 text-xs text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(74,222,128,0.12)]" />
            Realtime sync healthy
          </div>
        </div>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <Logo markSize={34} />
      <div>
        <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Admin panel</div>
      </div>
    </div>
  );
}
