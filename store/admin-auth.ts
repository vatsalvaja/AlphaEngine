"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const ADMIN_EMAIL = "admin@alphaengine.com";
export const ADMIN_PASSWORD = "123456";

export type AdminUser = {
  email: string;
  name: string;
  role: "Super Admin";
};

type AdminAuthState = {
  user: AdminUser | null;
  login: (email: string, password: string) => { ok: true } | { ok: false; error: string };
  logout: () => void;
};

export const useAdminAuthStore = create<AdminAuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (email, password) => {
        if (email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
          set({
            user: {
              email: ADMIN_EMAIL,
              name: "Alphaengine Admin",
              role: "Super Admin",
            },
          });
          return { ok: true };
        }

        return {
          ok: false,
          error: "Invalid credentials. Use admin@alphaengine.com / 123456",
        };
      },
      logout: () => set({ user: null }),
    }),
    { name: "alphaengine.admin.auth" }
  )
);
