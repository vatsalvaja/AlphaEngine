"use client";
import { useState } from "react";
import { toast } from "sonner";
import { cn, formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMarketStore } from "@/store/market";
import { getInstrument } from "@/lib/market";

type OrderType = "MARKET" | "LIMIT" | "SL" | "SL-M";
type Product = "MIS" | "CNC";

export function OrderPanel() {
  const activeSymbol = useMarketStore((s) => s.activeSymbol);
  const lastPrice = useMarketStore((s) => s.lastPrice[activeSymbol]) ?? getInstrument(activeSymbol)?.basePrice ?? 0;

  const [side, setSide] = useState<"BUY" | "SELL">("BUY");
  const [qty, setQty] = useState<number>(1);
  const [price, setPrice] = useState<number>(+lastPrice.toFixed(2));
  const [orderType, setOrderType] = useState<OrderType>("MARKET");
  const [product, setProduct] = useState<Product>("MIS");
  const [sl, setSl] = useState<string>("");
  const [tgt, setTgt] = useState<string>("");

  const total = qty * (orderType === "MARKET" ? lastPrice : price || 0);

  function submit() {
    toast.success(`${side} · ${qty} ${activeSymbol}`, {
      description: `${orderType} · ${product} @ ${orderType === "MARKET" ? "market" : formatINR(price)}`,
    });
  }

  return (
    <div className="flex flex-col h-full">
      {/* side toggle */}
      <div className="grid grid-cols-2 gap-2 p-4 border-b border-border/60">
        <button
          onClick={() => setSide("BUY")}
          className={cn(
            "py-2 rounded-md text-sm font-medium transition-colors",
            side === "BUY"
              ? "bg-success/20 text-success border border-success/40"
              : "bg-card/60 text-muted-foreground border border-border/60 hover:text-foreground"
          )}
        >
          BUY
        </button>
        <button
          onClick={() => setSide("SELL")}
          className={cn(
            "py-2 rounded-md text-sm font-medium transition-colors",
            side === "SELL"
              ? "bg-danger/20 text-danger border border-danger/40"
              : "bg-card/60 text-muted-foreground border border-border/60 hover:text-foreground"
          )}
        >
          SELL
        </button>
      </div>

      <div className="p-4 space-y-4 overflow-y-auto flex-1">
        {/* product + type */}
        <div className="grid grid-cols-2 gap-2">
          <SegmentedButton
            options={["MIS", "CNC"] as const}
            value={product}
            onChange={(v) => setProduct(v)}
            label="Product"
          />
          <SegmentedButton
            options={["MARKET", "LIMIT"] as const}
            value={orderType === "SL" || orderType === "SL-M" ? "LIMIT" : (orderType as "MARKET" | "LIMIT")}
            onChange={(v) => setOrderType(v)}
            label="Type"
          />
        </div>

        {/* qty */}
        <div className="space-y-1.5">
          <Label>Quantity</Label>
          <div className="flex gap-1.5">
            <Input
              type="number"
              value={qty}
              min={1}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              className="font-mono tabular"
            />
            {[10, 25, 50, 100].map((q) => (
              <button
                key={q}
                onClick={() => setQty(q)}
                className="px-2 rounded-md border border-border/60 bg-card/40 text-xs font-mono hover:border-primary/40 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* price */}
        {orderType === "LIMIT" && (
          <div className="space-y-1.5">
            <Label>Limit price</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                ₹
              </span>
              <Input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                step="0.05"
                className="pl-7 font-mono tabular"
              />
            </div>
          </div>
        )}

        {/* SL / Target */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label>Stop loss</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                ₹
              </span>
              <Input
                value={sl}
                onChange={(e) => setSl(e.target.value)}
                placeholder="Optional"
                className="pl-7 font-mono tabular"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Target</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                ₹
              </span>
              <Input
                value={tgt}
                onChange={(e) => setTgt(e.target.value)}
                placeholder="Optional"
                className="pl-7 font-mono tabular"
              />
            </div>
          </div>
        </div>

        {/* summary */}
        <div className="rounded-lg border border-border/60 bg-background/40 p-3.5 space-y-2 text-xs">
          <Row k="LTP" v={<span className="font-mono tabular">{formatINR(lastPrice)}</span>} />
          <Row
            k="Order value"
            v={<span className="font-mono tabular text-foreground">{formatINR(total)}</span>}
          />
          <Row
            k="Brokerage"
            v={<span className="font-mono tabular">{formatINR(total * 0.0003)}</span>}
          />
          <div className="border-t border-border/60 my-1.5" />
          <Row
            k="Margin required"
            v={
              <span className="font-mono tabular text-foreground font-medium">
                {formatINR(total * (product === "MIS" ? 0.2 : 1))}
              </span>
            }
          />
        </div>
      </div>

      <div className="p-4 border-t border-border/60">
        <Button
          onClick={submit}
          size="lg"
          variant={side === "BUY" ? "success" : "danger"}
          className="w-full"
        >
          {side} {qty} {activeSymbol}
        </Button>
        <p className="mt-2 text-[10px] text-center text-muted-foreground font-mono">
          Demo · Orders are simulated (no real brokerage calls)
        </p>
      </div>
    </div>
  );
}

function SegmentedButton<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  label?: string;
}) {
  return (
    <div className="space-y-1.5">
      {label && <Label>{label}</Label>}
      <div className="grid grid-cols-2 gap-1 p-0.5 rounded-md border border-border/60 bg-card/40">
        {options.map((o) => (
          <button
            key={o}
            onClick={() => onChange(o)}
            className={cn(
              "py-1.5 text-xs font-mono rounded transition-colors",
              value === o ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{k}</span>
      {v}
    </div>
  );
}
