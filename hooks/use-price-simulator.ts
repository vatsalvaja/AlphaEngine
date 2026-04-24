"use client";
import { useEffect } from "react";
import { useMarketStore } from "@/store/market";
import { getMarketStatus } from "@/lib/market";

/**
 * Drives live price ticks while market is OPEN.
 * Safe to mount multiple times (uses a single interval per component).
 */
export function usePriceSimulator(intervalMs = 1500) {
  const tick = useMarketStore((s) => s.tick);
  useEffect(() => {
    const id = setInterval(() => {
      const { status } = getMarketStatus();
      if (status === "OPEN") tick();
    }, intervalMs);
    return () => clearInterval(id);
  }, [tick, intervalMs]);
}
