"use client";
import { useEffect, useState } from "react";
import { useAdminAuthStore } from "@/store/admin-auth";

export function useAdminAuth() {
  const user = useAdminAuthStore((s) => s.user);
  const login = useAdminAuthStore((s) => s.login);
  const logout = useAdminAuthStore((s) => s.logout);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);

  return {
    user,
    login,
    logout,
    hydrated,
    isAuthenticated: hydrated && !!user,
  };
}
