import React, { useEffect } from "react";

type MetricModalProps = {
  open: boolean;
  title?: string;
  onClose: () => void;
  children?: React.ReactNode;
};

export default function MetricModal({ open, title, onClose, children }: MetricModalProps) {
  // ✅ Call hooks unconditionally; guard inside the effect
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl rounded-2xl border border-white/10 bg-neutral-950/90 p-4 shadow-2xl">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white/90">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-lg border border-white/10 px-2 py-1 text-sm text-white/70 hover:bg-white/5"
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
