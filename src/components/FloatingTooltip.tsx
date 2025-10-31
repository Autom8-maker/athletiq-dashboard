import React from "react";

type Line = { label: string; value: string | number };
export default function FloatingTooltip({
  pos,
  title,
  lines = [],
}: {
  pos?: { x: number; y: number };
  title?: string;
  lines?: Line[];
}) {
  if (!pos) return null;
  return (
    <div
      className="pointer-events-none fixed z-[9999] rounded-xl border border-white/15 bg-black/80 px-3 py-2 shadow-xl backdrop-blur"
      style={{
        left: pos.x + 16,    // nudge away from cursor
        top: pos.y + 16,
        transform: "translateZ(0)",
      }}
    >
      {title ? <div className="text-sm text-white/80">{title}</div> : null}
      {lines.length ? (
        <div className="mt-1 text-base font-semibold text-white">
          {lines.map((l, i) => (
            <div key={i}>
              <span className="text-white/70 mr-1">{l.label}:</span>
              {l.value}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
