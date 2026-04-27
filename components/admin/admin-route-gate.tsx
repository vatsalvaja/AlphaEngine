"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAdminAuth } from "@/hooks/use-admin-auth";

export function AdminRouteGate({ children }: { children: React.ReactNode }) {
  const { hydrated, isAuthenticated } = useAdminAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!hydrated) return;
    if (!isAuthenticated) {
      router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [hydrated, isAuthenticated, pathname, router]);

  if (!hydrated || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <div className="mx-auto flex min-h-screen max-w-md items-center justify-center px-6">
          <div className="w-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="h-4 w-28 animate-pulse rounded bg-white/10" />
            <div className="mt-4 space-y-3">
              <div className="h-16 animate-pulse rounded-xl bg-white/10" />
              <div className="h-16 animate-pulse rounded-xl bg-white/10" />
              <div className="h-11 animate-pulse rounded-xl bg-cyan-400/20" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
