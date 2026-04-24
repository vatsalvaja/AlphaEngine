# AlphaEngine

AI-powered algorithmic trading platform for Indian markets.
Next.js 14 (App Router) · TypeScript · Tailwind CSS · shadcn-style primitives · Zustand · TradingView Lightweight Charts · Framer Motion.

**All data is mock/simulated — no backend calls.**

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Demo login

```
email:    demo@gmail.com
password: demo123
```

## Routes

### Marketing (public)
- `/` — Home (hero, features, how-it-works, testimonials, CTA)
- `/about`
- `/pricing` — monthly/yearly toggle, feature comparison
- `/contact`
- `/login`, `/signup`

### Trading app (auth-gated, redirects to `/login`)
- `/app` — Dashboard: portfolio value, day PnL, open positions, win-rate, equity curve, market status, live watchlist, recent signals
- `/app/terminal` — Candlestick chart (lightweight-charts), symbol select, 1m/5m/15m/1h/1D, buy/sell markers, order panel (MIS/CNC, qty, SL/target)
- `/app/signals` — Live signals list with filters (BUY/SELL/ACTIVE)
- `/app/trades` — Trade journal with PnL summary + filters
- `/app/settings` — Strategy library, risk controls, broker connections, account

## Architecture

```
app/                  Next App Router routes (marketing/auth/app groups)
components/           Shared UI primitives + brand + marketing/app chrome
  ui/                 Button, Card, Input, Select, Dialog, Switch, Tabs, …
  brand/              Logo
  marketing/          Navbar, Footer, Hero, Features, etc.
  app/                Sidebar, Topbar, AuthGate, AppRuntime
features/             Domain features (dashboard, terminal)
hooks/                use-auth, use-market-status, use-price-simulator, use-signal-simulator
lib/                  utils (formatters), market (instruments + market hours)
store/                Zustand stores (auth, market)
mock/                 Deterministic data generators + schema files
public/               favicon.svg
```

### Mock runtime
- Prices tick every ~1.8s while NSE market hours are open (09:15–15:30 IST, Mon–Fri) via `usePriceSimulator`.
- A fresh signal + toast fires every 28–68s during market hours via `useSignalSimulator`.
- All candle, signal, and trade data is generated via seeded mulberry32 PRNG so views are deterministic.

### Auth
- Hardcoded credentials live in `store/auth.ts`.
- Session persists in `localStorage` (Zustand `persist`).
- `AuthGate` client component redirects unauthenticated users to `/login`.

## Design system

- **Palette** — obsidian noir (`hsl(240 6% 6%)`) with electric lime (`#D9FF4F`) signature accent; success green / danger red for market semantics.
- **Typography** — *Instrument Serif* (display, italic) · *Manrope* (body) · *JetBrains Mono* (tabular/numeric).
- **Motion** — Framer Motion reveals on scroll, animated counters on PnL, pulse-ring live indicators, shine on CTAs.
- **Details** — glassmorphism surfaces, faint grid overlays, radial brand mesh backgrounds, tabular-num everywhere numbers matter.
