"use client";
import { useEffect } from "react";
import { toast } from "sonner";
import { useMarketStore } from "@/store/market";
import { INSTRUMENTS, getMarketStatus } from "@/lib/market";
import type { Signal } from "@/mock/generate";

/**
 * Periodically generates a fresh signal + fires a toast.
 * Only runs during market hours.
 */
export function useSignalSimulator({
  minDelayMs = 22_000,
  maxDelayMs = 55_000,
  enabled = true,
}: { minDelayMs?: number; maxDelayMs?: number; enabled?: boolean } = {}) {
  const pushSignal = useMarketStore((s) => s.pushSignal);

  useEffect(() => {
    if (!enabled) return;
    let timer: ReturnType<typeof setTimeout>;

    const schedule = () => {
      const delay = minDelayMs + Math.random() * (maxDelayMs - minDelayMs);
      timer = setTimeout(() => {
        const { status } = getMarketStatus();
        if (status === "OPEN") {
          const inst = INSTRUMENTS[Math.floor(Math.random() * INSTRUMENTS.length)];
          const side: "BUY" | "SELL" = Math.random() > 0.5 ? "BUY" : "SELL";
          const entry = +(inst.basePrice * (1 + (Math.random() - 0.5) * 0.006)).toFixed(2);
          const slPct = 0.003 + Math.random() * 0.007;
          const tgtPct = 0.008 + Math.random() * 0.014;
          const sig: Signal = {
            id: `SIG-${Date.now().toString(36).toUpperCase()}`,
            symbol: inst.symbol,
            side,
            entry,
            sl: side === "BUY" ? +(entry * (1 - slPct)).toFixed(2) : +(entry * (1 + slPct)).toFixed(2),
            target:
              side === "BUY" ? +(entry * (1 + tgtPct)).toFixed(2) : +(entry * (1 - tgtPct)).toFixed(2),
            confidence: Math.floor(68 + Math.random() * 30),
            timestamp: Date.now(),
            strategy: ["Momentum Breakout", "VWAP Pullback", "Supertrend Cross"][Math.floor(Math.random() * 3)],
            status: "ACTIVE",
          };
          pushSignal(sig);
          toast[side === "BUY" ? "success" : "error"](
            `New ${side} signal · ${inst.symbol}`,
            {
              description: `Entry ₹${entry} · SL ₹${sig.sl} · TGT ₹${sig.target} · ${sig.confidence}% conf`,
            }
          );
        }
        schedule();
      }, delay);
    };
    schedule();
    return () => clearTimeout(timer);
  }, [pushSignal, minDelayMs, maxDelayMs, enabled]);
}
