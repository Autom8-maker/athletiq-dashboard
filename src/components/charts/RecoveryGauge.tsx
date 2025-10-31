import React from "react";

function gradientFor(value: number) {
  if (value >= 80)  return { id: "recGrad", start: "#22c55e", end: "#16a34a" }; // green
  if (value >= 60)  return { id: "recGrad", start: "#f59e0b", end: "#f97316" }; // amber→orange
  return { id: "recGrad", start: "#ef4444", end: "#dc2626" };                    // red
}

export default function RecoveryGauge({ value = 74 }: { value: number }) {
  const v = Math.max(0, Math.min(100, value));
  const { id, start, end } = gradientFor(v);
  const r = 18;
  const C = 2 * Math.PI * r;
  const dash = (v / 100) * C;

  return (
    <div className="relative w-40 h-40">
      <svg viewBox="0 0 42 42" className="w-40 h-40 -rotate-90">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={start} />
            <stop offset="100%" stopColor={end} />
          </linearGradient>
        </defs>
        <circle cx="21" cy="21" r={r} className="stroke-gray-800" strokeWidth="6" fill="none" />
        <circle
          cx="21" cy="21" r={r}
          strokeLinecap="round"
          stroke={`url(#${id})`}
          strokeWidth="6" fill="none"
          strokeDasharray={`${dash} ${C}`}
        />
      </svg>
      {/* upright center label */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-3xl font-bold text-gray-100">{v}</div>
          <div className="text-xs text-gray-400 mt-1">HVR</div>
        </div>
      </div>
    </div>
  );
}

