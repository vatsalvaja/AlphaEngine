"use client";
import { useMemo } from "react";

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function PnlChart({ points = 72, seed = 42 }: { points?: number; seed?: number }) {
  const data = useMemo(() => {
    const rnd = mulberry32(seed);
    let v = 0;
    const arr: number[] = [];
    for (let i = 0; i < points; i++) {
      v += (rnd() - 0.45) * 1.4;
      arr.push(v);
    }
    return arr;
  }, [points, seed]);

  const W = 1200, H = 280, pad = 12;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = Math.max(0.001, max - min);
  const step = (W - pad * 2) / (data.length - 1);
  const last = data[data.length - 1];
  const positive = last >= 0;

  const toY = (v: number) => H - pad - ((v - min) / range) * (H - pad * 2);
  const points2d = data.map((v, i) => ({ x: pad + i * step, y: toY(v) }));
  const line = points2d.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(" ");
  const area = `${line} L ${W - pad} ${H} L ${pad} ${H} Z`;
  const zeroY = toY(0);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[280px]" preserveAspectRatio="none">
      <defs>
        <linearGradient id="pnl_pos" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9FF4F" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#D9FF4F" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pnl_neg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F87171" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#F87171" stopOpacity="0" />
        </linearGradient>
        <pattern id="pnl_grid" width="60" height="40" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#pnl_grid)" />
      {/* zero line */}
      <line
        x1={pad}
        x2={W - pad}
        y1={zeroY}
        y2={zeroY}
        stroke="rgba(255,255,255,0.15)"
        strokeDasharray="4 4"
        strokeWidth="1"
      />
      <path d={area} fill={positive ? "url(#pnl_pos)" : "url(#pnl_neg)"} />
      <path d={line} fill="none" stroke={positive ? "#D9FF4F" : "#F87171"} strokeWidth="2" strokeLinejoin="round" />
      {/* dot at end */}
      <circle cx={points2d.at(-1)!.x} cy={points2d.at(-1)!.y} r="4" fill={positive ? "#D9FF4F" : "#F87171"} />
      <circle cx={points2d.at(-1)!.x} cy={points2d.at(-1)!.y} r="8" fill={positive ? "#D9FF4F" : "#F87171"} opacity="0.2" />
    </svg>
  );
}
