import React from "react";

export default function ReadinessRing({ value = 78 }: { value: number }) {
  const v = Math.max(0, Math.min(100, value));
  const r = 18;
  const C = 2 * Math.PI * r;
  const dash = (v / 100) * C;

  return (
    <div className="relative w-44 h-44">
      <svg viewBox="0 0 42 42" className="w-44 h-44 -rotate-90">
        <defs>
          <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"  stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <circle cx="21" cy="21" r={r} className="stroke-gray-800" strokeWidth="6" fill="none" />
        <circle
          cx="21" cy="21" r={r}
          strokeLinecap="round"
          stroke="url(#blueGrad)"
          strokeWidth="6" fill="none"
          strokeDasharray={`${dash} ${C}`}
        />
      </svg>
      {/* upright center label */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-sm text-gray-400">Readiness</div>
          <div className="text-3xl font-bold text-gray-100">{v}%</div>
          <div className="text-xs text-gray-500 mt-1">7day</div>
        </div>
      </div>
    </div>
  );
}

