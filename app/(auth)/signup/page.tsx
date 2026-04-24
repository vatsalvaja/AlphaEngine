"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Mail, User, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/auth";

export default function SignupPage() {
  const router = useRouter();
  const signup = useAuthStore((s) => s.signup);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const res = signup(name, email, password);
      setLoading(false);
      if (!res.ok) return toast.error(res.error);
      toast.success("Account created", { description: "Welcome to AlphaEngine." });
      router.push("/app");
    }, 700);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl md:text-5xl tracking-tight">Create account.</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Seven-day free trial. No broker required to explore.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="pl-9"
              placeholder="Rohan Sharma"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="pl-9"
              placeholder="you@desk.com"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60" />
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="pl-9"
              placeholder="At least 8 characters"
              minLength={6}
            />
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full shine" disabled={loading}>
          {loading ? "Creating…" : <>Create account <ArrowRight className="ml-2 h-4 w-4" /></>}
        </Button>

        <p className="text-[11px] text-muted-foreground/70 text-center">
          By creating an account you agree to our Terms and acknowledge our Risk Disclosure.
        </p>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Already registered?{" "}
        <Link href="/login" className="text-foreground font-medium hover:text-primary transition-colors">
          Log in
        </Link>
      </p>
    </div>
  );
}
