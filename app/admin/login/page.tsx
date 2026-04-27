"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { ADMIN_EMAIL, ADMIN_PASSWORD } from "@/store/admin-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default function AdminLoginPage() {
  const router = useRouter();
  const { hydrated, isAuthenticated, login } = useAdminAuth();
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState(ADMIN_PASSWORD);
  const [submitting, setSubmitting] = useState(false);
  const [nextPath, setNextPath] = useState("/admin/dashboard");

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const next = new URLSearchParams(window.location.search).get("next");
    setNextPath(next && next.startsWith("/admin") ? next : "/admin/dashboard");
  }, []);

  useEffect(() => {
    if (hydrated && isAuthenticated) {
      router.replace("/admin/dashboard");
    }
  }, [hydrated, isAuthenticated, router]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 800));
    const result = login(email, password);

    if (!result.ok) {
      setSubmitting(false);
      toast.error(result.error);
      return;
    }

    toast.success("Welcome back", { description: "Opening the admin dashboard." });
    router.replace(nextPath);
  }

  return (
    <div className="min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.14),transparent_24%)]" />
      <div className="relative grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
        <section className="hidden border-r border-white/10 p-10 lg:flex lg:flex-col">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-base font-bold text-slate-950">
              AE
            </div>
            <div>
              <h1 className="text-xl font-semibold">Alphaengine</h1>
              <p className="text-sm text-slate-400">Admin operations workspace</p>
            </div>
          </div>

          <div className="mt-auto max-w-lg">
            <p className="text-sm uppercase tracking-[0.22em] text-cyan-300/80">Control Center</p>
            <h2 className="mt-4 text-5xl font-semibold tracking-tight text-white">
              Manage customers, billing, and platform operations from one place.
            </h2>
            <div className="mt-8 grid gap-4">
              {[
                "Responsive dashboard with modular page sections",
                "Protected admin routes backed by local storage auth",
                "Mock datasets structured for future API integration",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <ShieldCheck className="h-5 w-5 text-cyan-300" />
                  <span className="text-sm text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-10">
          <Card className="w-full max-w-md rounded-3xl border-white/10 bg-slate-900/75 shadow-2xl shadow-cyan-950/30">
            <CardContent className="p-8">
              <div className="mb-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                  <LockKeyhole className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white">Admin Login</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Use the demo credentials below to access the Alphaengine admin panel.
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="admin-email">Email</Label>
                  <Input
                    id="admin-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="border-white/10 bg-white/5"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="admin-password">Password</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="border-white/10 bg-white/5"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full rounded-xl bg-cyan-400 text-slate-950 hover:bg-cyan-300" disabled={submitting}>
                  {submitting ? "Signing in..." : "Sign in to admin"}
                  {!submitting && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
              </form>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-400">
                <p>Demo email: {ADMIN_EMAIL}</p>
                <p className="mt-1">Password: {ADMIN_PASSWORD}</p>
              </div>

              <p className="mt-6 text-center text-xs text-slate-500">
                Looking for the product site?{" "}
                <Link href="/" className="text-cyan-300 hover:text-cyan-200">
                  Return to Alphaengine
                </Link>
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
