import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface BellCurveViewProps {
  score: number;
  percentile?: number;
  className?: string;
  tone?: "light" | "dark";
  variant?: "default" | "violet";
  youreHereLabel?: string;
  betterThanLabel?: string;
  ariaLabel?: string;
}

function buildGaussianPoints(width: number, topPad: number, curveHeight: number, steps = 120) {
  const mean = 50;
  const std = 15;
  const pts: Array<{ x: number; y: number }> = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = t * width;
    const val = mean + (t * 2 - 1) * 2.5 * std;
    const z = (val - mean) / std;
    const y = topPad + curveHeight * (1 - Math.exp(-0.5 * z * z));
    pts.push({ x, y });
  }
  return pts;
}

/**
 * BellCurveView renders the user's score position along a normal distribution curve.
 */
export function BellCurveView({
  score,
  percentile,
  className,
  tone = "light",
  variant = "default",
  youreHereLabel = "You're here",
  betterThanLabel,
  ariaLabel,
}: BellCurveViewProps) {
  const uid = useId().replace(/:/g, "");
  const std = 15;
  const mean = 50;
  const clippedZ = Math.max(-2.35, Math.min(2.35, (score - mean) / std));
  const percent = ((clippedZ + 2.5) / 5) * 100;

  if (variant === "violet") {
    const w = 320;
    const baselineY = 112;
    const curveHeight = 90;
    const topPad = baselineY - curveHeight;
    const pts = buildGaussianPoints(w, topPad, curveHeight);
    const lineD = pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");
    const areaD = `M 0 ${baselineY} ${pts
      .map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ")} L ${w} ${baselineY} Z`;
    const markerX = Math.max(24, Math.min(w - 24, (percent / 100) * w));
    const curveYAtMarker = topPad + curveHeight * (1 - Math.exp(-0.5 * clippedZ * clippedZ));
    const betterThan = percentile ?? Math.min(98, Math.max(12, Math.round(percent)));
    const resolvedBetterThan = betterThanLabel ?? `Better than ${betterThan}% of people`;

    return (
      <div className={cn("flex w-full flex-col items-center", className)}>
        <div className="w-full max-w-[320px]">
          <svg
            viewBox={`0 0 ${w} 150`}
            className="h-auto w-full overflow-visible"
            role="img"
            aria-label={ariaLabel ?? resolvedBetterThan}
          >
            <defs>
              <linearGradient id={`violetFill-${uid}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#1D0647" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#5E14EA" stopOpacity="0.98" />
              </linearGradient>
              <clipPath id={`violetClip-${uid}`}>
                <rect x="0" y="0" width={markerX} height={baselineY} />
              </clipPath>
            </defs>

            {/* Violet fill up to the user's score marker */}
            <path d={areaD} fill={`url(#violetFill-${uid})`} clipPath={`url(#violetClip-${uid})`} />

            {/* Subtle horizontal baseline */}
            <line x1="16" y1={baselineY} x2={w - 16} y2={baselineY} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

            {/* Crisp white bell curve */}
            <path d={lineD} fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />

            {/* Vertical cutoff line to curve at score position */}
            <line
              x1={markerX}
              y1={curveYAtMarker}
              x2={markerX}
              y2={baselineY}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1"
            />

            {/* White upward triangle indicator + You're here caption */}
            <g transform={`translate(${markerX}, ${baselineY})`}>
              <polygon points="0,3 -7,16 7,16" fill="#FFFFFF" />
              <text
                x="0"
                y="34"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11.5"
                fontWeight="600"
                style={{ fontFamily: "var(--font-lm-sans), system-ui, sans-serif" }}
              >
                {youreHereLabel}
              </text>
            </g>
          </svg>
        </div>

        <p className="mt-2 text-center text-xs text-zinc-400">
          {resolvedBetterThan}
        </p>
      </div>
    );
  }

  const dark = tone === "dark";
  const grid = dark ? "rgba(255,255,255,0.06)" : "rgba(24,24,27,0.06)";
  const marker = dark ? "rgba(255,255,255,0.16)" : "rgba(24,24,27,0.12)";
  const labelColor = dark ? "rgba(255,255,255,0.45)" : "rgba(63,63,70,0.72)";
  const fillTop = dark ? "0.35" : "0.22";
  const pts = buildGaussianPoints(460, 20, 180);
  const lineD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

  return (
    <div className={cn("w-full flex flex-col items-center gap-[14px]", className)}>
      <div className="w-full max-w-[460px] relative" style={{ height: 200 }}>
        <svg viewBox="0 0 460 200" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id={`curveGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={dark ? "#D4A359" : "#18181b"} stopOpacity={fillTop} />
              <stop offset="100%" stopColor={dark ? "#D4A359" : "#18181b"} stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`curveStroke-${uid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={dark ? "#71717a" : "#a1a1aa"} />
              <stop offset="50%" stopColor={dark ? "#fafafa" : "#3f3f46"} />
              <stop offset="100%" stopColor={dark ? "#71717a" : "#a1a1aa"} />
            </linearGradient>
          </defs>

          <g stroke={grid} strokeWidth="1">
            {[20, 40, 60, 80, 100, 120, 140, 160, 180].map((y) => (
              <line key={y} x1="0" y1={y} x2="460" y2={y} />
            ))}
            {[46, 92, 138, 184, 230, 276, 322, 368, 414].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="200" />
            ))}
          </g>

          <path d={`M 0 200 ${lineD} L 460 200 Z`} fill={`url(#curveGrad-${uid})`} />
          <path d={lineD} stroke={`url(#curveStroke-${uid})`} strokeWidth="2.5" fill="none" />

          {[-2, -1, 0, 1, 2].map((sd) => {
            const x = 230 + (sd * 460) / 5;
            const label = sd === 0 ? "μ" : `${sd > 0 ? "+" : ""}${sd}σ`;
            return (
              <g key={sd} transform={`translate(${x}, 200)`}>
                <line y1="0" y2="-180" stroke={marker} strokeWidth="1" strokeDasharray="4,4" />
                <text
                  x="0"
                  y="15"
                  textAnchor="middle"
                  fill={labelColor}
                  fontSize="10"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  {label}
                </text>
              </g>
            );
          })}

          <g transform={`translate(${46 + (percent / 100) * 368}, 0)`}>
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="200"
              stroke={dark ? "#D4A359" : "#18181b"}
              strokeWidth="2"
              strokeDasharray="6,4"
            />
            <polygon points="0,0 -8,12 8,12" fill={dark ? "#D4A359" : "#18181b"} />
            <text
              x="0"
              y="36"
              textAnchor="middle"
              fill={dark ? "#FAFAFA" : "#18181b"}
              fontSize="12"
              fontWeight="700"
              fontFamily="var(--font-lm-mono), monospace"
            >
              Score {score}
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
