import Link from "next/link";
import { Logo } from "@/components/brand/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen grid lg:grid-cols-2">
      {/* left column — visual */}
      <div className="relative hidden lg:flex flex-col justify-between p-10 overflow-hidden border-r border-border/50">
        <div className="absolute inset-0 hero-mesh" />
        <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
        <div className="relative flex items-center justify-between">
          <Link href="/"><Logo markSize={32} /></Link>
          <Link href="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            ← Back to site
          </Link>
        </div>
        <div className="relative max-w-md">
          <blockquote className="font-display text-3xl md:text-4xl leading-tight tracking-tight text-balance">
            "The cleanest terminal I've used on any retail platform in India. Execution parity between paper and
            live is a superpower."
          </blockquote>
          <div className="mt-6 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-lime-300/30 to-lime-400/5 border border-border/60" />
            <div>
              <div className="text-sm font-medium">Nivedita Rao</div>
              <div className="text-xs text-muted-foreground">Options desk · Hyderabad</div>
            </div>
          </div>
        </div>
      </div>

      {/* right column — form */}
      <div className="flex flex-col">
        <div className="flex lg:hidden items-center justify-between p-6 border-b border-border/50">
          <Link href="/"><Logo markSize={28} /></Link>
          <Link href="/" className="text-xs text-muted-foreground">
            ← Back
          </Link>
        </div>
        <div className="flex-1 flex items-center justify-center p-6 md:p-10">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>
    </div>
  );
}
