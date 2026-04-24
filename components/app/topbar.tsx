"use client";
import { LogOut, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";
import { useMarketStatus, useClock } from "@/hooks/use-market-status";
import { useAuthStore } from "@/store/auth";
import { useRouter } from "next/navigation";

export function Topbar() {
  const { user } = useAuth();
  const status = useMarketStatus();
  const now = useClock();
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "AE";

  const statusColor =
    status.status === "OPEN" ? "bg-success" : status.status === "PRE_OPEN" ? "bg-amber-400" : "bg-muted-foreground";

  return (
    <header className="h-14 flex items-center gap-4 px-6 border-b border-border/60 bg-background/70 backdrop-blur-xl sticky top-0 z-20">
      <div className="hidden md:flex flex-1 max-w-sm relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
        <Input
          placeholder="Search symbols, strategies, trades…"
          className="pl-9 h-9 bg-card/40"
        />
        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-muted-foreground/70 border border-border/60 rounded px-1.5 py-0.5">
          ⌘K
        </kbd>
      </div>

      <div className="flex-1 md:flex-none" />

      {/* Market status */}
      <div className="hidden sm:flex items-center gap-3 rounded-lg border border-border/60 bg-card/40 px-3 h-9">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            {status.status === "OPEN" && (
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-success" />
            )}
            <span className={cn("relative inline-flex h-2 w-2 rounded-full", statusColor)} />
          </span>
          <span className="text-xs font-mono">
            {status.status === "OPEN"
              ? "LIVE"
              : status.status === "PRE_OPEN"
                ? "PRE-OPEN"
                : "CLOSED"}
          </span>
        </div>
        <span className="h-4 w-px bg-border" />
        <span className="text-xs text-muted-foreground tabular font-mono">
          {now
            ? now.toLocaleTimeString("en-IN", { hour12: false, timeZone: "Asia/Kolkata" })
            : "--:--:--"}{" "}
          IST
        </span>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/40 hover:bg-card/70 transition-colors pr-3 pl-1.5 h-9">
            <div className="h-6 w-6 rounded-md bg-gradient-to-br from-primary/60 to-lime-500/60 flex items-center justify-center text-[10px] font-medium text-primary-foreground">
              {initials}
            </div>
            <span className="hidden sm:inline text-xs font-medium max-w-[120px] truncate">
              {user?.name ?? "Guest"}
            </span>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <div className="px-2 py-2">
            <div className="text-sm font-medium">{user?.name}</div>
            <div className="text-xs text-muted-foreground truncate">{user?.email}</div>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="gap-2"
          >
            <LogOut className="h-4 w-4" /> Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
