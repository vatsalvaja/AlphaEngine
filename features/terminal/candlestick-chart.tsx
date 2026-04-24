"use client";
import { useEffect, useRef } from "react";
import { createChart, ColorType, type IChartApi, type ISeriesApi, CrosshairMode } from "lightweight-charts";
import type { Candle } from "@/mock/generate";
import type { Signal } from "@/mock/generate";

export function CandlestickChart({
  candles,
  signals = [],
}: {
  candles: Candle[];
  signals?: Signal[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const volRef = useRef<ISeriesApi<"Histogram"> | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: "#a1a1aa",
        fontFamily: "var(--font-jetbrains), monospace",
        fontSize: 11,
      },
      grid: {
        vertLines: { color: "rgba(255,255,255,0.04)" },
        horzLines: { color: "rgba(255,255,255,0.04)" },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: { color: "rgba(217,255,79,0.3)", labelBackgroundColor: "#D9FF4F" },
        horzLine: { color: "rgba(217,255,79,0.3)", labelBackgroundColor: "#D9FF4F" },
      },
      rightPriceScale: { borderColor: "rgba(255,255,255,0.06)" },
      timeScale: { borderColor: "rgba(255,255,255,0.06)", timeVisible: true, secondsVisible: false },
      width: containerRef.current.clientWidth,
      height: containerRef.current.clientHeight,
    });

    const candleSeries = chart.addCandlestickSeries({
      upColor: "#4ADE80",
      downColor: "#F87171",
      borderUpColor: "#4ADE80",
      borderDownColor: "#F87171",
      wickUpColor: "#4ADE80",
      wickDownColor: "#F87171",
    });

    const volSeries = chart.addHistogramSeries({
      priceFormat: { type: "volume" },
      priceScaleId: "",
      color: "rgba(255,255,255,0.2)",
    });
    volSeries.priceScale().applyOptions({ scaleMargins: { top: 0.85, bottom: 0 } });

    chartRef.current = chart;
    seriesRef.current = candleSeries;
    volRef.current = volSeries;

    const ro = new ResizeObserver(() => {
      if (containerRef.current && chart) {
        chart.applyOptions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    });
    ro.observe(containerRef.current);

    return () => {
      ro.disconnect();
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
      volRef.current = null;
    };
  }, []);

  // Push data
  useEffect(() => {
    if (!seriesRef.current || !volRef.current) return;
    const data = candles.map((c) => ({
      time: c.time as never,
      open: c.open,
      high: c.high,
      low: c.low,
      close: c.close,
    }));
    seriesRef.current.setData(data);
    volRef.current.setData(
      candles.map((c) => ({
        time: c.time as never,
        value: c.volume,
        color: c.close >= c.open ? "rgba(74,222,128,0.25)" : "rgba(248,113,113,0.25)",
      }))
    );
    // markers — lightweight-charts requires ascending time order and unique times
    if (candles.length > 0) {
      const used = new Set<number>();
      const marks = signals
        .slice(0, 6)
        .map((s, i) => {
          let idx = Math.max(0, candles.length - 12 - i * 6);
          while (used.has(candles[idx]?.time) && idx + 1 < candles.length) idx++;
          const c = candles[idx];
          if (!c) return null;
          used.add(c.time);
          return {
            time: c.time as never,
            position: (s.side === "BUY" ? "belowBar" : "aboveBar") as "belowBar" | "aboveBar",
            color: s.side === "BUY" ? "#4ADE80" : "#F87171",
            shape: (s.side === "BUY" ? "arrowUp" : "arrowDown") as "arrowUp" | "arrowDown",
            text: s.side,
          };
        })
        .filter((m): m is NonNullable<typeof m> => m !== null)
        .sort((a, b) => (a.time as unknown as number) - (b.time as unknown as number));
      seriesRef.current.setMarkers(marks);
    }
    chartRef.current?.timeScale().fitContent();
  }, [candles, signals]);

  return <div ref={containerRef} className="w-full h-full min-h-[420px]" />;
}
