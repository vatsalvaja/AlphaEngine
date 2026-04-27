"use client";
import { useState } from "react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminTopbar } from "@/components/admin/admin-topbar";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="admin-shell-bg relative min-h-screen text-foreground">
      <div className="pointer-events-none absolute inset-0 hero-mesh opacity-60" />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.14]" />
      <div className="relative flex min-h-screen">
        <AdminSidebar open={sidebarOpen} onOpenChange={setSidebarOpen} />
        <div className="flex min-w-0 flex-1 flex-col lg:pl-72">
          <AdminTopbar onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 px-4 pb-8 pt-5 sm:px-6 lg:px-8 lg:pt-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
