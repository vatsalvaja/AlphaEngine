"use client";
import { LogOut, Menu, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAdminAuth } from "@/hooks/use-admin-auth";

export function AdminTopbar({ onMenuClick }: { onMenuClick: () => void }) {
  const router = useRouter();
  const { user, logout } = useAdminAuth();
  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() ?? "AE";

  return (
    <header className="sticky top-0 z-20 border-b admin-divider bg-background/50 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick} aria-label="Open sidebar">
          <Menu className="h-4 w-4" />
        </Button>

        <div className="relative hidden max-w-md flex-1 md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/70" />
          <Input
            placeholder="Search users, orders, alerts"
            className="admin-panel h-10 rounded-2xl border-0 pl-9 text-foreground placeholder:text-muted-foreground/70"
          />
        </div>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden rounded-full border border-primary/10 bg-primary/5 px-3 py-1.5 text-xs text-primary/90 sm:block">
            Live admin workspace
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="admin-panel flex items-center gap-3 rounded-full px-2 py-1.5 transition-colors hover:bg-white/10">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground shadow-[0_0_24px_-8px_rgba(217,255,79,0.85)]">
                  {initials}
                </div>
                <div className="hidden text-left sm:block">
                  <div className="text-sm font-medium text-white">{user?.name}</div>
                  <div className="text-xs text-muted-foreground">{user?.role}</div>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-2">
                <div className="text-sm font-medium">{user?.name}</div>
                <div className="text-xs text-muted-foreground">{user?.email}</div>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="gap-2"
                onClick={() => {
                  logout();
                  router.replace("/admin/login");
                }}
              >
                <LogOut className="h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
