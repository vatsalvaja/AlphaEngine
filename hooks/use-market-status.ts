"use client";
import { useEffect, useState } from "react";
import { getMarketStatus, type MarketStatus } from "@/lib/market";

export function useMarketStatus(pollMs = 30_000) {
  const [state, setState] = useState<{ status: MarketStatus; label: string; nextChange: string }>(
    () => getMarketStatus()
  );
  useEffect(() => {
    const id = setInterval(() => setState(getMarketStatus()), pollMs);
    return () => clearInterval(id);
  }, [pollMs]);
  return state;
}

export function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}
