"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroPreview } from "./hero-preview";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* atmospheric layers */}
      <div className="pointer-events-none absolute inset-0 hero-mesh" />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

      <div className="container relative pt-24 pb-20 lg:pt-32 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-card/40 backdrop-blur px-3 py-1 text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-primary" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-muted-foreground">Live on NSE · BSE · MCX</span>
            <span className="h-3 w-px bg-border" />
            <span className="text-foreground/80">v1.0 released</span>
          </div>

          <h1 className="mt-8 font-display text-5xl md:text-7xl lg:text-[88px] leading-[0.95] tracking-tight text-balance">
            <span className="block italic text-muted-foreground/80 text-2xl md:text-3xl mb-3 tracking-normal">
              Algorithms that trade
            </span>
            <span className="block">the <span className="text-gradient-brand">Indian markets,</span></span>
            <span className="block font-light italic">with discipline.</span>
          </h1>

          <p className="mt-6 mx-auto max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
            AlphaEngine is an AI-powered algorithmic trading platform built for serious NSE and BSE operators.
            Signals, strategies, and risk controls — in one cohesive workspace.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild size="xl" className="shine group w-full sm:w-auto">
              <Link href="/signup">
                Get started free
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="w-full sm:w-auto">
              <Link href="/app">
                <Play className="mr-2 h-3.5 w-3.5" />
                View demo
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-xs text-muted-foreground/70 font-mono">
            Demo login · demo@gmail.com · demo123
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 md:mt-24"
        >
          <HeroPreview />
        </motion.div>
      </div>
    </section>
  );
}
