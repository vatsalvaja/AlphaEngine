# AlphaEngine — Client Demo Guide

> **AlphaEngine** is an AI-powered algorithmic trading platform built for the Indian markets (NSE · BSE · MCX). It combines **signal generation, a strategy engine, a risk-management layer, and real-time analytics** into a single cohesive workspace — designed to give retail and prop traders the same class of tooling that institutional desks rely on.

This document is written as **a demo runbook**. Read the top-to-bottom walkthrough to deliver a crisp 10-minute demo; flip to the reference sections for Q&A and deeper dives.

---

## Table of contents

1. [Quick start](#1-quick-start)
2. [The 10-minute demo script](#2-the-10-minute-demo-script)
3. [Product map — every screen, in one page](#3-product-map)
4. [Feature deep-dive](#4-feature-deep-dive)
5. [Benefits & value proposition](#5-benefits--value-proposition)
6. [Technical snapshot (for technical evaluators)](#6-technical-snapshot)
7. [What's real vs. what's mock in this demo](#7-whats-real-vs-whats-mock)
8. [Talking points & objection handling](#8-talking-points--objection-handling)

---

## 1. Quick start

### Run the app locally

```bash
npm install
npm run dev      # open http://localhost:3000
```

Production build (if you want to demo from a deployed URL):

```bash
npm run build
npm run start
```

### Demo credentials

| Field    | Value             |
| -------- | ----------------- |
| Email    | `demo@gmail.com`  |
| Password | `demo123`         |

These are already pre-filled on the login form — you can sign in with a single click.

### Recommended demo browser setup

- **Window**: widescreen (1440×900 or larger). The trading terminal truly shines at full width.
- **Color**: dark mode is mandatory — AlphaEngine is designed noir-first.
- **Audio**: none needed, but expect **toast notifications** when mock signals fire.
- **Network**: fully offline-capable — there are no backend calls to fail.

---

## 2. The 10-minute demo script

Delivered in sequence, this script walks the client through every important surface of AlphaEngine. Timings are approximate.

### Act I · The marketing site (≈ 2 minutes)

**Open `http://localhost:3000/`.** Let the hero breathe for a moment before talking — the radial mesh background, the live ticker, and the editorial headline set the tone.

**Point out:**
- **"Algorithms that trade the Indian markets, with discipline"** — the positioning: systematic, not discretionary.
- **Live ticker strip** with RELIANCE, TCS, INFY, HDFCBANK, NIFTY 50, BANKNIFTY — all six instruments we support, scrolling live-styled data.
- **The embedded terminal preview** under the hero — this is a real snapshot of what's inside the app. It doubles as a product demo without making the user click.

**Scroll down. Stop at each section for 5–10 seconds:**
- **Features grid** — six pillars: Smart Signals · Strategy Engine · Risk Management · Real-time Analytics · Paper→Live · Broker-neutral.
- **"From zero to systematic, in four steps"** — the connect-broker → pick-strategy → paper-trade → go-live progression.
- **Stats strip** — 2.4M signals, 18,000 operators, ₹840Cr daily volume, 99.98% uptime. (These are mock for the demo, obviously.)
- **Testimonials** — four Indian-market operator personas.
- **CTA** — the corner-bracketed "Stop trading reactively. Start trading systematically" panel.

**Click `/pricing`.** Show the **monthly/yearly toggle** — it uses layout animation to slide between pill positions. Compare the three tiers (Basic / Pro / Enterprise), scroll to the **full feature comparison table** underneath.

**Click `/contact`.** Quick pass — point out that the form is functional (submits with a success toast).

**Click `/about`.** Mission, vision, "Why AlphaEngine" grid. Keep it brief.

### Act II · Auth (≈ 30 seconds)

**Click "Get started" or "Log in" in the nav.**

- The auth layout is **split 50/50**: a visual column on the left with a mock testimonial, the form on the right.
- Credentials are **pre-filled**. Click **Sign in**.
- A success toast fires, then you're redirected to the workspace.

### Act III · The Dashboard (≈ 2 minutes)

**Landing page: `/app`.** This is the mission-control view.

**Call out the top bar:**
- **Search** with `⌘K` shortcut hint.
- **Live market status pill** — green "LIVE" dot when NSE is open (09:15–15:30 IST, Mon–Fri), otherwise "CLOSED". The clock ticks in IST regardless of the viewer's timezone.
- **Profile menu** with logout.

**Four stat cards animate in:**
- **Portfolio Value** (₹12.48L) — animated counter, delta % chip.
- **Day PnL** — colored green or red based on sign.
- **Open Positions** — integer counter with "active signals" context.
- **Win Rate (30d)** — percentage with win/loss breakdown.

**Equity curve** — a smooth 30-day PnL chart with dashed zero-line, closing marker, and a metrics strip underneath (Sharpe, Max DD, Trades, Avg R:R). Toggle the timeframe pills (1D/1W/1M/3M/YTD) to show they're interactive.

**Right column — Market card** — live status, IST clock, session hours.

**Bottom-left — Live Watchlist.** **This is the moment to pause for a beat.** If the NSE market is open when you're demoing, prices will **tick every ~1.8 seconds** — watch for the subtle green/red flash behind the row as prices update. Explain: *"That flash is what retail traders are used to seeing on Zerodha Kite — we built the same micro-interaction because it matters for situational awareness."*

**Bottom-right — Recent Signals** — six latest engine signals with strategy label and confidence %.

### Act IV · The Trading Terminal (≈ 3 minutes)

**Click "Terminal" in the sidebar.** This is the **hero screen** of the application. Full-width candlestick chart on the left, order ticket on the right.

**Top bar walk-through:**
- **Symbol selector** (left) — open the dropdown, show all six instruments with their full names underneath. Switch from RELIANCE to **NIFTY 50**. The chart redraws.
- **Live price** (big, tabular) — updates with the same tick rate as the dashboard watchlist.
- **Timeframe tabs** (right) — click through **1m · 5m · 15m · 1h · 1D**. Each shows a different-resolution candlestick set.

**The chart itself (left column):**
- Built with **TradingView Lightweight Charts** — the same library major exchanges embed.
- **Green/red candles**, volume histogram at the bottom, faint gridlines, yellow-lime crosshair that follows the mouse.
- **BUY/SELL arrow markers** on the chart — these are the engine's most recent signals on this symbol. Hover a marker to see a tooltip.
- **OHLCV strip** below the chart: Open · High · Low · Close · Volume.

**The order ticket (right column):** *Spend real time here — this is where operators will live.*
- **BUY / SELL toggle** — colored segmented buttons. Click BUY.
- **Product toggle**: **MIS** (intraday, ~5x leverage) vs. **CNC** (delivery, 1x). Switch between them and watch the "Margin required" line update at the bottom.
- **Order type**: MARKET (default, no price input) vs. LIMIT (shows a price field).
- **Quantity** — type a number, or click the **10 / 25 / 50 / 100 quick-picks**.
- **Stop loss** and **Target** fields — optional, rupee-denominated.
- **Order summary panel** — LTP, Order value, Brokerage (at 0.03% of notional), Margin required.
- Click **"BUY N RELIANCE"** at the bottom. A success toast fires: *"BUY · 10 RELIANCE · MARKET · MIS @ market"*.

**Say:** *"This is the complete order workflow a broker like Zerodha would accept. In production, this submit button routes to whichever broker the user has connected."*

### Act V · Signals & Trades (≈ 1.5 minutes)

**Click "Signals" in the sidebar.**

- Full-page table: symbol · side · entry · stop-loss · target · confidence bar · status · timestamp.
- Use the **ALL / BUY / SELL / ACTIVE** filters at the top — the count next to each filter updates live.
- Point out the **confidence bars** — visual progress meter from 0–100%.

**Click "Trades".**

- **Summary strip** at the top: Total PnL (colored) · Trades · Wins/Losses · Win rate.
- Main table: symbol · side · qty · status · entry · exit · PnL · return % · opened-at.
- Toggle the **WIN** and **LOSS** filters to isolate winners/losers. Good trade journals matter — call that out.

### Act VI · Settings (≈ 1 minute)

**Click "Settings".** Four tabs — this is where traders configure the engine.

- **Strategy** — five named strategies (Momentum Breakout, VWAP Pullback, Supertrend Cross, RSI Divergence, Mean Reversion). Each can be **toggled on/off independently**. Flip one. Say: *"Flipping this off immediately stops signals from that strategy reaching the live book."*
- **Risk** — two card grid:
  - **Position sizing**: max per-trade risk, max % of capital, max open positions.
  - **Kill-switches**: daily loss limit, auto square-off at 15:20, pause on 3 consecutive losses.
  - **Per-symbol limits**, **Alerts channels** (email/push/SMS).
- **Brokers** — Zerodha (shown as Connected ✓), Upstox, Angel One, Fyers (all with Connect buttons). Click a Connect button — a toast explains the OAuth flow would wire up here.
- **Account** — name, email, timezone, plan. Click **Save changes**.

### Act VII · The live signal moment (optional, ≈ 30 seconds)

If you demo **during NSE market hours**, keep the browser open long enough (28–68 seconds) and a **live signal toast will fire on its own** in the top-right corner. Something like:

> **New BUY signal · RELIANCE**
> Entry ₹2,847.50 · SL ₹2,836.10 · TGT ₹2,874.30 · 87% conf

**This is your killer moment.** Wave at the toast and say: *"That's the strategy engine firing autonomously. In production, this is what the user sees throughout the trading day — 10 to 30 times, depending on their strategy mix."*

### Act VIII · Close (≈ 30 seconds)

- Click the **profile avatar** (top-right) → **Log out** → you're back on the marketing site.
- This closes the demo cleanly: you've shown marketing, auth, and every major app surface.

---

## 3. Product map

A single-page cheat-sheet of every route and what lives on it.

### Public (marketing)

| Route      | What's there                                                                    |
| ---------- | ------------------------------------------------------------------------------- |
| `/`        | Hero with embedded terminal preview, features grid, how-it-works, stats, testimonials, CTA |
| `/about`   | Vision, mission, principles, "Why AlphaEngine" grid                             |
| `/pricing` | Monthly/yearly toggle, three-tier pricing cards, full feature comparison table  |
| `/contact` | Functional contact form, email/phone/office info                                |
| `/login`   | Split-layout login with pre-filled demo credentials                             |
| `/signup`  | Split-layout sign-up (creates a Basic-tier session)                             |

### Protected (trading app) — requires login

| Route            | What's there                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| `/app`           | Dashboard: four stat cards, equity curve, market status, live watchlist, recent signals                             |
| `/app/terminal`  | Candlestick chart + volume + signal markers, symbol selector, timeframe tabs, full order ticket                      |
| `/app/signals`   | Filterable signals table (ALL / BUY / SELL / ACTIVE) with confidence bars                                            |
| `/app/trades`    | PnL summary + filterable trade journal (ALL / OPEN / CLOSED / WIN / LOSS)                                           |
| `/app/settings`  | Four tabs: Strategy library, Risk controls, Broker connections, Account                                             |

---

## 4. Feature deep-dive

### 4.1 Smart Signals

- Six instruments covered: **RELIANCE, TCS, INFY, HDFCBANK, NIFTY 50, BANKNIFTY**.
- Each signal carries a full contract: **symbol · side · entry · stop-loss · target · confidence % · strategy name · timestamp · lifecycle status** (ACTIVE, TRIGGERED, EXPIRED).
- Rendered as toast notifications in real time and archived in the Signals page.
- Confidence is shown both as a number and a visual bar — traders can quickly filter to "only ≥ 85%" setups.

### 4.2 Strategy Engine

Five named strategies ship in the library:

| Strategy            | Style                                  |
| ------------------- | -------------------------------------- |
| Momentum Breakout   | Intraday ORB (Opening Range Breakout)  |
| VWAP Pullback       | Pullbacks to VWAP on strong tape       |
| Supertrend Cross    | Trend flips on 1h bar closes           |
| RSI Divergence      | Bull/bear divergence scans             |
| Mean Reversion      | 3-sigma reversion on liquid names      |

Each can be **independently toggled** in Settings → Strategy. This is the primary "shape my book" control.

### 4.3 Risk Management

Built into the platform, not bolted on.

- **Position sizing caps** — hard limits on rupees-at-risk per trade, % of capital per trade, max open positions.
- **Daily kill-switches** — daily loss floor that pauses the engine, auto square-off at 15:20 for MIS, cool-downs after consecutive losses, book-value ceilings.
- **Per-symbol limits** — fine-grained caps by instrument.
- **Alert channels** — email, push, SMS. Separate toggles for signals, SL hits, kill-switch events, and daily digest.

### 4.4 Real-time Analytics

- **Live watchlist** — tick-flash animations on price updates (green = up-tick, red = down-tick).
- **Equity curve** — aggregate 30-day PnL with Sharpe, Max Drawdown, Total Trades, Avg R:R surfaced.
- **Stat cards** — animated counters (portfolio, PnL, positions, win rate) with delta chips.
- **Per-symbol OHLCV** — Open, High, Low, Close, Volume strip on the terminal below every chart.

### 4.5 Trading Terminal

- Powered by **TradingView Lightweight Charts** — the production-grade charting library used by Binance, FTX historicals, and many brokers.
- **Candles + volume** — standard green/red candlesticks with a volume histogram floor.
- **Five timeframes** — 1m, 5m, 15m, 1h, 1D.
- **Signal overlays** — BUY/SELL arrow markers plotted in-place on the price chart.
- **Crosshair** — follows the cursor with styled IST labels on both axes.

### 4.6 Order Ticket

Mirrors the contract a live Indian broker would accept:

- **Side**: BUY / SELL
- **Product**: MIS (intraday, leveraged) / CNC (delivery, 1x)
- **Type**: MARKET / LIMIT
- **Quantity** + quick-picks (10, 25, 50, 100)
- **Stop loss** (optional, ₹)
- **Target** (optional, ₹)
- **Summary**: LTP · order value · brokerage · margin required
- **Submit**: fires a toast confirming the simulated order

### 4.7 Broker-neutral integration

Settings → Brokers shows four connection slots:

- **Zerodha Kite** (shown as ✓ connected in the demo)
- **Upstox Pro**
- **Angel One SmartAPI**
- **Fyers**

Switching brokers should **not** require rewriting a single strategy file — that's the architectural commitment.

### 4.8 Market status engine

The top bar and Dashboard "Market" card reflect real NSE trading hours:

- **PRE-OPEN**: 09:00–09:15 IST
- **LIVE**: 09:15–15:30 IST (Mon–Fri)
- **CLOSED**: outside those hours, weekends, holidays (weekend detection is automatic)

During **CLOSED**, the live-price simulator deliberately stops ticking — this mirrors how a production feed would behave.

---

## 5. Benefits & value proposition

Three ways to pitch the value, depending on your audience.

### For the retail operator

| Pain point                                | How AlphaEngine solves it                                             |
| ----------------------------------------- | --------------------------------------------------------------------- |
| "I can't watch charts all day"            | Signals come to you — email, push, in-app toast                        |
| "I blow up on revenge trades"             | Daily kill-switches + loss-limit pauses the engine automatically      |
| "My backtest never matches live"          | Paper and live run on identical code paths — no translation layer     |
| "My broker app is a swamp"                | Noir-first, dense-but-readable workspace built around the NSE tape    |
| "I want to switch brokers but can't"      | Broker-neutral — strategies don't change when you swap Zerodha↔Upstox |

### For the prop desk / family office

- **Multi-account orchestration** on Enterprise — one strategy, multiple broker accounts.
- **Auditable fills** — every signal → order → fill carries a lineage.
- **Dedicated infrastructure** available on the Enterprise plan.
- **Custom strategy development** and white-glove onboarding.

### For the platform evaluator

- **SaaS economics**: ₹1,999/mo Pro tier, ₹2,499/mo monthly. No per-trade fees. No data vendor markups.
- **Unit economics**: platform revenue + broker referral + optional data tier.
- **Moat**: paper-to-live parity, the risk engine, and focus on Indian instruments the global players ignore.

---

## 6. Technical snapshot

For the technical person in the room.

### Stack

| Layer              | Choice                                                                |
| ------------------ | --------------------------------------------------------------------- |
| Framework          | **Next.js 14** (App Router)                                           |
| Language           | **TypeScript**, strict mode                                           |
| Styling            | **Tailwind CSS v3** + CSS variables for theming                       |
| Component library  | Custom shadcn/ui-style primitives (Radix-powered)                     |
| Charts             | **TradingView Lightweight Charts** (candles + volume)                 |
| State              | **Zustand** + `persist` middleware (localStorage)                     |
| Animation          | **Framer Motion** (reveals, counters, layout animations)              |
| Notifications      | **Sonner** (toasts)                                                   |
| Icons              | **lucide-react**                                                      |
| Fonts              | Instrument Serif (display) · Manrope (body) · JetBrains Mono (data)   |

### Architecture

```
app/                   App Router routes grouped by (marketing), (auth), and /app
components/            Shared UI primitives, brand, marketing and app chrome
  ui/                  Button, Card, Input, Select, Dialog, Tabs, Switch, Sonner, ...
  brand/               Logo + wordmark
  marketing/           Navbar, Footer, Hero, Features, How-it-works, Stats, ...
  app/                 Sidebar, Topbar, AuthGate, AppRuntime, MobileNav
features/              Domain surfaces
  dashboard/           Equity curve, watchlist, market-status card
  terminal/            Candlestick chart, order panel, symbol select, timeframe tabs
hooks/                 use-auth, use-market-status, use-price-simulator, use-signal-simulator
lib/                   utils (formatters), market (instruments + hours)
store/                 Zustand stores (auth, market)
mock/                  Deterministic PRNG data generators + schema files
```

### Build footprint

Production bundle (measured via `next build`):

- 14 pages, all **statically pre-rendered**
- First Load JS shared by all routes: **87.2 KB**
- Largest page: `/app/terminal` @ 15.4 KB page + 140 KB first-load (includes lightweight-charts)

### Performance notes

- **All data is deterministic** via a seeded mulberry32 PRNG — views reload identically.
- **Price ticks** every 1.8s, signal generation every 28–68s — both **gated to NSE market hours** so the UI is idle when the market is closed.
- **Auth gate** is client-side with a hydration-safe pattern — no flash of unauthenticated content.

---

## 7. What's real vs. what's mock

Full transparency — this is a **frontend-only demo**. Here's the exact honesty map:

| Capability                 | Demo state                                                                         |
| -------------------------- | ---------------------------------------------------------------------------------- |
| UI / UX                    | ✅ **Production-grade** — every pixel is final-quality                             |
| Candlestick charts         | ✅ **Real library** (TradingView Lightweight Charts) with deterministic mock OHLCV |
| Price ticking              | 🟡 **Simulated** (local PRNG, gated to NSE hours)                                  |
| Signal generation          | 🟡 **Simulated** — randomized during market hours, fully typed & lifecycle-tracked |
| Order submission           | 🟡 **Simulated** — submit flows show toast confirmations, no broker API calls      |
| Broker connections         | 🟡 **UI present** — OAuth and SDK integration not wired in demo                    |
| Authentication             | 🟡 **Hardcoded** (`demo@gmail.com`/`demo123`) + localStorage persistence           |
| Market status (open/closed)| ✅ **Real** NSE trading hours (09:15–15:30 IST, Mon–Fri)                          |
| Trade journal              | 🟡 **Deterministic mock** — 24 simulated trades with realistic PnL distribution    |

**None of this is a toy.** Every mock system uses the same data shape a live backend would populate. The day this ships to production, only the **data sources** change — the UI, state layer, and charting work unchanged.

---

## 8. Talking points & objection handling

### "Why build this in India?"

The Indian markets are the fastest-growing retail trading market in the world, but the tooling lags the West by a decade. Zerodha solved onboarding — nobody has solved the **workflow** problem. AlphaEngine is built for that gap.

### "How is this different from Streak / Tradetron / Algotest?"

- **UX**: those are spreadsheet-shaped tools. AlphaEngine is a product.
- **Risk-first**: the risk engine is load-bearing, not an afterthought — kill-switches are a first-class surface.
- **Paper = Live parity**: the single biggest retail failure mode (backtest/live divergence) is designed out architecturally.

### "SEBI compliance?"

- The platform is a **signal and workflow** product — it doesn't discretionarily trade on behalf of users. Users retain approval on every order, or configure explicit auto-fire with hard limits.
- Every signal and trade is **fully auditable** by design. Lineage from strategy → signal → order → fill.

### "How do you make money?"

- **Subscription** — Basic (free), Pro (₹1,999/mo yearly / ₹2,499 monthly), Enterprise (custom).
- **Broker referral revenue** — Indian brokers typically pay referral fees.
- **Enterprise services** — custom strategies, dedicated infra, SLA support.

### "When can we trade live?"

- Broker integration is the primary gap. Prioritized roadmap: **Zerodha Kite → Upstox → Angel One → Fyers** (that's the actual volume order).
- Each integration is ~2 weeks of real engineering time. The UI is complete today.

### "What breaks first at scale?"

- The current simulator is per-browser — it'd move to a WebSocket backend in production.
- Strategy execution would live on a backend runner, not the browser.
- Charts already use the production library.

---

## Appendix · Shortcuts for the demo presenter

- **Skip the marketing tour** — jump straight to `/login` if the client has already seen marketing decks.
- **Demo during market hours** (Mon–Fri, 09:15–15:30 IST) for the full live-ticking experience. Outside those hours, call out that the simulator is paused — it's by design.
- **Pre-open the Terminal page** and switch to NIFTY 50 before the demo starts — NIFTY has the most visually satisfying candle chart.
- **Resize the window down** at some point to show the mobile-responsive bottom nav and collapsible chrome.
- **Log out and log back in** if you want to show that session persistence works — your state survives a page reload but is cleared on explicit logout.

---

*AlphaEngine · Institutional tooling for retail traders · NSE · BSE · MCX*
