export type MarketStatus = "OPEN" | "CLOSED" | "PRE_OPEN";

export const INSTRUMENTS = [
  { symbol: "RELIANCE", name: "Reliance Industries", sector: "Energy", basePrice: 2847.5 },
  { symbol: "TCS", name: "Tata Consultancy Services", sector: "IT", basePrice: 4156.3 },
  { symbol: "INFY", name: "Infosys", sector: "IT", basePrice: 1892.75 },
  { symbol: "HDFCBANK", name: "HDFC Bank", sector: "Banking", basePrice: 1678.4 },
  { symbol: "NIFTY50", name: "NIFTY 50", sector: "Index", basePrice: 24135.8 },
  { symbol: "BANKNIFTY", name: "Bank NIFTY", sector: "Index", basePrice: 52847.25 },
] as const;

export type Instrument = (typeof INSTRUMENTS)[number];
export type Symbol = Instrument["symbol"];

export function getInstrument(symbol: string): Instrument | undefined {
  return INSTRUMENTS.find((i) => i.symbol === symbol);
}

/**
 * NSE trading hours: 09:15 to 15:30 IST, Mon–Fri.
 * We compute in the user's locale as IST via toLocaleString offset.
 */
export function getMarketStatus(now: Date = new Date()): {
  status: MarketStatus;
  label: string;
  nextChange: string;
} {
  const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const day = ist.getDay();
  const hours = ist.getHours();
  const minutes = ist.getMinutes();
  const totalMin = hours * 60 + minutes;

  const isWeekday = day >= 1 && day <= 5;
  const OPEN_MIN = 9 * 60 + 15;
  const CLOSE_MIN = 15 * 60 + 30;
  const PREOPEN_MIN = 9 * 60;

  if (!isWeekday) {
    return { status: "CLOSED", label: "Market closed", nextChange: "Opens Mon 09:15 IST" };
  }

  if (totalMin >= PREOPEN_MIN && totalMin < OPEN_MIN) {
    return { status: "PRE_OPEN", label: "Pre-open", nextChange: "Opens 09:15 IST" };
  }
  if (totalMin >= OPEN_MIN && totalMin < CLOSE_MIN) {
    return { status: "OPEN", label: "Market live", nextChange: "Closes 15:30 IST" };
  }
  return { status: "CLOSED", label: "Market closed", nextChange: "Opens tomorrow 09:15 IST" };
}
