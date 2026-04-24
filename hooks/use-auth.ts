"use client";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/auth";

/**
 * Hydration-safe auth hook.
 * SSR returns { user: null, hydrated: false } and snaps to real state on mount.
 */
export function useAuth() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return { user, hydrated, isAuthenticated: hydrated && !!user, logout };
}
