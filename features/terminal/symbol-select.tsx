"use client";
import { INSTRUMENTS } from "@/lib/market";
import { useMarketStore } from "@/store/market";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export function SymbolSelect() {
  const activeSymbol = useMarketStore((s) => s.activeSymbol);
  const setSymbol = useMarketStore((s) => s.setSymbol);
  return (
    <Select value={activeSymbol} onValueChange={(v) => setSymbol(v as typeof activeSymbol)}>
      <SelectTrigger className="w-[190px] h-9 font-mono text-xs">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {INSTRUMENTS.map((i) => (
          <SelectItem key={i.symbol} value={i.symbol}>
            <div className="flex flex-col">
              <span className="text-sm">{i.symbol}</span>
              <span className="text-[10px] text-muted-foreground">{i.name}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
