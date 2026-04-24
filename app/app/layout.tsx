import { AuthGate } from "@/components/app/auth-gate";
import { Sidebar } from "@/components/app/sidebar";
import { Topbar } from "@/components/app/topbar";
import { AppRuntime } from "@/components/app/app-runtime";
import { MobileNav } from "@/components/app/mobile-nav";

export const metadata = { title: "AlphaEngine · Workspace" };

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGate>
      <AppRuntime />
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Topbar />
          <main className="flex-1 min-w-0 pb-16 md:pb-0">{children}</main>
        </div>
      </div>
      <MobileNav />
    </AuthGate>
  );
}
