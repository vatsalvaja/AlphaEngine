"use client";
import { usePriceSimulator } from "@/hooks/use-price-simulator";
import { useSignalSimulator } from "@/hooks/use-signal-simulator";

/**
 * Mounts the live price + signal simulators once at the app layout level.
 * Keeps simulation state consistent as the user navigates between app pages.
 */
export function AppRuntime() {
  usePriceSimulator(1800);
  useSignalSimulator({ minDelayMs: 28_000, maxDelayMs: 68_000 });
  return null;
}
