"use client";
import { create } from "zustand";
import { INSTRUMENTS, getInstrument, type Symbol } from "@/lib/market";
import { generateCandles, generateSignals, generateTrades, type Candle, type Signal, type Trade } from "@/mock/generate";

export type Timeframe = "1m" | "5m" | "15m" | "1h" | "1D";

const TF_MINUTES: Record<Timeframe, number> = {
  "1m": 1,
  "5m": 5,
  "15m": 15,
  "1h": 60,
  "1D": 60 * 24,
};

type MarketState = {
  activeSymbol: Symbol;
  timeframe: Timeframe;
  candlesBySymbol: Partial<Record<Symbol, Partial<Record<Timeframe, Candle[]>>>>;
  lastPrice: Partial<Record<Symbol, number>>;
  dayChange: Partial<Record<Symbol, number>>;
  signals: Signal[];
  trades: Trade[];
  setSymbol: (s: Symbol) => void;
  setTimeframe: (tf: Timeframe) => void;
  ensureCandles: (s: Symbol, tf: Timeframe) => Candle[];
  tick: () => void;
  pushSignal: (sig: Signal) => void;
};

function initialLastPrice() {
  const map: Partial<Record<Symbol, number>> = {};
  const change: Partial<Record<Symbol, number>> = {};
  INSTRUMENTS.forEach((i) => {
    map[i.symbol] = i.basePrice;
    change[i.symbol] = (Math.random() - 0.45) * 2;
  });
  return { map, change };
}

const initial = initialLastPrice();

export const useMarketStore = create<MarketState>((set, get) => ({
  activeSymbol: "RELIANCE",
  timeframe: "15m",
  candlesBySymbol: {},
  lastPrice: initial.map,
  dayChange: initial.change,
  signals: generateSignals(),
  trades: generateTrades(),
  setSymbol: (s) => set({ activeSymbol: s }),
  setTimeframe: (tf) => set({ timeframe: tf }),
  ensureCandles: (s, tf) => {
    const state = get();
    const existing = state.candlesBySymbol[s]?.[tf];
    if (existing) return existing;
    const inst = getInstrument(s)!;
    const candles = generateCandles(s, TF_MINUTES[tf], 220, inst.basePrice, s.charCodeAt(0) + TF_MINUTES[tf]);
    const next = { ...state.candlesBySymbol };
    next[s] = { ...(next[s] || {}), [tf]: candles };
    set({ candlesBySymbol: next });
    return candles;
  },
  tick: () => {
    const { lastPrice, dayChange } = get();
    const nextPrice = { ...lastPrice };
    const nextChange = { ...dayChange };
    INSTRUMENTS.forEach((i) => {
      const curr = nextPrice[i.symbol] ?? i.basePrice;
      const vol = i.basePrice * 0.0008;
      const delta = (Math.random() - 0.5) * vol;
      const newP = Math.max(1, curr + delta);
      nextPrice[i.symbol] = +newP.toFixed(2);
      nextChange[i.symbol] = +(((newP - i.basePrice) / i.basePrice) * 100).toFixed(2);
    });
    set({ lastPrice: nextPrice, dayChange: nextChange });
  },
  pushSignal: (sig) => set((s) => ({ signals: [sig, ...s.signals].slice(0, 60) })),
}));
