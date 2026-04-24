import { INSTRUMENTS, type Symbol } from "@/lib/market";

export type Candle = {
  time: number; // unix seconds
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

export type Signal = {
  id: string;
  symbol: Symbol;
  side: "BUY" | "SELL";
  entry: number;
  sl: number;
  target: number;
  confidence: number;
  timestamp: number;
  strategy: string;
  status: "ACTIVE" | "TRIGGERED" | "EXPIRED";
};

export type Trade = {
  id: string;
  symbol: Symbol;
  side: "BUY" | "SELL";
  qty: number;
  entry: number;
  exit: number | null;
  pnl: number;
  status: "OPEN" | "CLOSED";
  openedAt: number;
  closedAt: number | null;
  product: "MIS" | "CNC";
};

/**
 * Seeded PRNG so generated data is deterministic across renders.
 */
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateCandles(
  symbol: Symbol,
  timeframeMinutes: number,
  count: number,
  basePrice: number,
  seed = 42
): Candle[] {
  const rnd = mulberry32(seed + timeframeMinutes + symbol.charCodeAt(0));
  const candles: Candle[] = [];
  const nowSec = Math.floor(Date.now() / 1000);
  const stepSec = timeframeMinutes * 60;
  let price = basePrice;
  const volatility = basePrice * 0.0025;

  for (let i = count - 1; i >= 0; i--) {
    const time = nowSec - i * stepSec;
    const drift = (rnd() - 0.48) * volatility;
    const open = price;
    const close = Math.max(1, price + drift);
    const hi = Math.max(open, close) + rnd() * volatility * 0.8;
    const lo = Math.min(open, close) - rnd() * volatility * 0.8;
    const volume = Math.floor(rnd() * 500000 + 50000);
    candles.push({
      time,
      open: +open.toFixed(2),
      high: +hi.toFixed(2),
      low: +lo.toFixed(2),
      close: +close.toFixed(2),
      volume,
    });
    price = close;
  }
  return candles;
}

const STRATEGIES = [
  "Momentum Breakout",
  "Mean Reversion",
  "VWAP Pullback",
  "ORB-15",
  "Supertrend Cross",
  "RSI Divergence",
];

export function generateSignals(count = 18, seed = 7): Signal[] {
  const rnd = mulberry32(seed);
  const now = Date.now();
  const signals: Signal[] = [];
  for (let i = 0; i < count; i++) {
    const inst = INSTRUMENTS[Math.floor(rnd() * INSTRUMENTS.length)];
    const side = rnd() > 0.45 ? "BUY" : "SELL";
    const entry = +(inst.basePrice * (1 + (rnd() - 0.5) * 0.01)).toFixed(2);
    const slPct = 0.004 + rnd() * 0.008;
    const tgtPct = 0.008 + rnd() * 0.018;
    const sl = side === "BUY" ? +(entry * (1 - slPct)).toFixed(2) : +(entry * (1 + slPct)).toFixed(2);
    const target =
      side === "BUY" ? +(entry * (1 + tgtPct)).toFixed(2) : +(entry * (1 - tgtPct)).toFixed(2);
    const confidence = Math.floor(62 + rnd() * 35);
    const ageMin = Math.floor(rnd() * 360);
    const statusRoll = rnd();
    const status: Signal["status"] =
      statusRoll > 0.7 ? "TRIGGERED" : statusRoll > 0.15 ? "ACTIVE" : "EXPIRED";
    signals.push({
      id: `SIG-${(1000 + i).toString(36).toUpperCase()}`,
      symbol: inst.symbol,
      side,
      entry,
      sl,
      target,
      confidence,
      timestamp: now - ageMin * 60_000,
      strategy: STRATEGIES[Math.floor(rnd() * STRATEGIES.length)],
      status,
    });
  }
  return signals.sort((a, b) => b.timestamp - a.timestamp);
}

export function generateTrades(count = 24, seed = 11): Trade[] {
  const rnd = mulberry32(seed);
  const now = Date.now();
  const trades: Trade[] = [];
  for (let i = 0; i < count; i++) {
    const inst = INSTRUMENTS[Math.floor(rnd() * INSTRUMENTS.length)];
    const side = rnd() > 0.5 ? "BUY" : "SELL";
    const qty = Math.floor(1 + rnd() * 50);
    const entry = +(inst.basePrice * (1 + (rnd() - 0.5) * 0.02)).toFixed(2);
    const open = i > 4;
    const moveDir = rnd() > 0.4 ? 1 : -1;
    const move = entry * (0.002 + rnd() * 0.02) * moveDir;
    const exit = open ? +(entry + move).toFixed(2) : null;
    const direction = side === "BUY" ? 1 : -1;
    const pnl = open ? +((exit! - entry) * qty * direction).toFixed(2) : +((move) * qty * direction).toFixed(2);
    const ageHr = Math.floor(rnd() * 120);
    trades.push({
      id: `TR-${(2000 + i).toString(36).toUpperCase()}`,
      symbol: inst.symbol,
      side,
      qty,
      entry,
      exit,
      pnl,
      status: open ? "CLOSED" : "OPEN",
      openedAt: now - ageHr * 3600_000,
      closedAt: open ? now - ageHr * 3600_000 + 45 * 60_000 : null,
      product: rnd() > 0.5 ? "MIS" : "CNC",
    });
  }
  return trades.sort((a, b) => b.openedAt - a.openedAt);
}
