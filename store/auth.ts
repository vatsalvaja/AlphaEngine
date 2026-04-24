"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AuthUser = {
  email: string;
  name: string;
  plan: "Basic" | "Pro" | "Enterprise";
};

type AuthState = {
  user: AuthUser | null;
  login: (email: string, password: string) => { ok: true } | { ok: false; error: string };
  signup: (name: string, email: string, password: string) =>
    | { ok: true }
    | { ok: false; error: string };
  logout: () => void;
};

const DEMO_EMAIL = "demo@gmail.com";
const DEMO_PASSWORD = "demo123";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (email, password) => {
        if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
          set({
            user: {
              email: DEMO_EMAIL,
              name: "Rohan Sharma",
              plan: "Pro",
            },
          });
          return { ok: true };
        }
        return {
          ok: false,
          error: "Invalid credentials. Try demo@gmail.com / demo123",
        };
      },
      signup: (name, email) => {
        if (!name || !email) return { ok: false, error: "Please fill all fields" };
        set({ user: { email, name, plan: "Basic" } });
        return { ok: true };
      },
      logout: () => set({ user: null }),
    }),
    { name: "alphaengine.auth" }
  )
);
