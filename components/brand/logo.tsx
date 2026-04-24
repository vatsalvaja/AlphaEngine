import { cn } from "@/lib/utils";

/**
 * AlphaEngine mark — a geometric "Α" (alpha) fused with a rising
 * step-chart spark, rendered on a rounded obsidian plate.
 */
export function LogoMark({ className, size = 28 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <rect x="0.5" y="0.5" width="39" height="39" rx="9.5" fill="#0A0A0B" stroke="url(#ae_border)" />
      {/* alpha silhouette */}
      <path
        d="M10 29 L18.5 12 H22 L30 29 H26.2 L24.3 24.6 H16.2 L14.3 29 Z M17.4 21.6 H23.1 L20.25 15.1 Z"
        fill="url(#ae_grad)"
      />
      {/* rising step spark */}
      <path
        d="M9 31 L14 31 L14 28.5 L19 28.5 L19 26 L24 26 L24 22.5 L29.5 22.5"
        stroke="#D9FF4F"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.95"
      />
      <circle cx="29.5" cy="22.5" r="1.6" fill="#D9FF4F" />
      <defs>
        <linearGradient id="ae_grad" x1="10" y1="12" x2="30" y2="29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F4FFD6" />
          <stop offset="1" stopColor="#D9FF4F" />
        </linearGradient>
        <linearGradient id="ae_border" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2A2A2E" />
          <stop offset="1" stopColor="#141416" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Logo({
  className,
  markSize = 28,
  showWord = true,
}: {
  className?: string;
  markSize?: number;
  showWord?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark size={markSize} />
      {showWord && (
        <span className="flex items-baseline leading-none">
          <span className="text-[15px] font-semibold tracking-tight text-foreground">Alpha</span>
          <span className="text-[15px] font-light italic tracking-tight font-display text-primary ml-0.5">
            Engine
          </span>
        </span>
      )}
    </div>
  );
}
