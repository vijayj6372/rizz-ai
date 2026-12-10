import React from "react";
import { cn } from "@/lib/utils";

interface BellCurveViewProps {
  score: number;
  className?: string;
  tone?: "light" | "dark";
}

/**
 * BellCurveView - Bell curve visualization for the Rank tab
 * Shows user's position on a normal distribution curve
 */
export function BellCurveView({ score, className, tone = "light" }: BellCurveViewProps) {
  const dark = tone === "dark";
  const grid = dark ? "rgba(255,255,255,0.06)" : "rgba(24,24,27,0.06)";
  const marker = dark ? "rgba(255,255,255,0.16)" : "rgba(24,24,27,0.12)";
  const labelColor = dark ? "rgba(255,255,255,0.45)" : "rgba(63,63,70,0.72)";
  const fillTop = dark ? "0.35" : "0.22";
  const std = 15;
  const mean = 50;
  const z = (score - mean) / std;
  const clippedZ = Math.max(-2.5, Math.min(2.5, z));
  const percent = 50 + (clippedZ / 2.5) * 50;

  return (
    <div
      className={cn(
        "w-full flex flex-col items-center gap-[14px]",
        className
      )}
    >
      <div className="w-full max-w-[460px] relative" style={{ height: 200 }}>
        <svg viewBox="0 0 460 200" preserveAspectRatio="none" className="w-full h-full">
          {/* Grid lines */}
          <defs>
            <linearGradient id={dark ? "curveGradientDark" : "curveGradient"} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={dark ? "#D4A359" : "#18181b"} stopOpacity={fillTop} />
              <stop offset="100%" stopColor={dark ? "#D4A359" : "#18181b"} stopOpacity="0" />
            </linearGradient>
            <linearGradient id={dark ? "curveStrokeDark" : "curveStroke"} x1="0" y1="0" x2="1" y2="0">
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

          {/* Bell curve area */}
          <path
            d={`M 0 200 ${getCurvePath()} L 460 200 Z`}
            fill={dark ? "url(#curveGradientDark)" : "url(#curveGradient)"}
          />

          <path
            d={`M 0 200 ${getCurvePath()}`}
            stroke={dark ? "url(#curveStrokeDark)" : "url(#curveStroke)"}
            strokeWidth="2.5"
            fill="none"
          />

          {/* Standard deviation markers */}
          {[-2, -1, 0, 1, 2].map((sd) => {
            const x = 230 + (sd * 460) / 5;
            const label = sd === 0 ? "μ" : `${sd > 0 ? "+" : ""}${sd}σ`;
            return (
              <g key={sd} transform={`translate(${x}, 200)`}>
                <line
                  y1="0"
                  y2="-180"
                  stroke={marker}
                  strokeWidth="1"
                  strokeDasharray="4,4"
                />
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

          {/* User position marker */}
          <g transform={`translate(${46 + (percent / 100) * 368}, 0)`}>
            {/* Vertical line */}
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="200"
              stroke={dark ? "#D4A359" : "#18181b"}
              strokeWidth="2"
              strokeDasharray="6,4"
            />
            {/* Marker triangle at top */}
            <polygon
              points="0,0 -8,12 8,12"
              fill={dark ? "#D4A359" : "#18181b"}
            />
            {/* Score label */}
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

      <p className={`max-w-[460px] text-center text-xs leading-5 ${dark ? "text-zinc-400" : "text-zinc-500"}`}>
        A drawing of this generated score on a normal curve. It is not a measurement of real faces, and it is not a population percentile.
      </p>
    </div>
  );
}

function getCurvePath(): string {
  const points: number[] = [];
  const mean = 50;
  const std = 15;
  const width = 460;
  const height = 180;

  for (let i = 0; i <= 100; i++) {
    const x = (i / 100) * width;
    const val = mean + ((i / 100) * 2 - 1) * 2.5 * std;
    const z = (val - mean) / std;
    const y = height * (1 - Math.exp(-0.5 * z * z)) + 20;
    points.push(x, y);
  }

  return "C " + points.slice(2).join(" ");
}
