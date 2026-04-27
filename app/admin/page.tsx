"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/hooks/use-admin-auth";

export default function AdminEntryPage() {
  const { hydrated, isAuthenticated } = useAdminAuth();
  const router = useRouter();

  useEffect(() => {
    if (!hydrated) return;
    router.replace(isAuthenticated ? "/admin/dashboard" : "/admin/login");
  }, [hydrated, isAuthenticated, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-300">
      Redirecting...
    </div>
  );
}
