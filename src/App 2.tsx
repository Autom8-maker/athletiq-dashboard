import React from "react";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-semibold tracking-tight">{children}</h2>;
}

function Chip({ label, value }: { label: string; value: string }) {
  return (
    <div className="card flex flex-col gap-1 px-4 py-3">
      <span className="text-xs text-gray-400">{label}</span>
      <span className="text-lg font-semibold">{value}</span>
    </div>
  );
}

function Ring({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <svg viewBox="0 0 42 42" className="w-40 h-40 -rotate-90">
      <circle cx="21" cy="21" r="18" className="stroke-gray-700" strokeWidth="5" fill="none"/>
      <circle
        cx="21" cy="21" r="18" strokeLinecap="round"
        className="stroke-electric" strokeWidth="5" fill="none"
        strokeDasharray={`${(pct/100)*113.1} 113.1`}
      />
      <g className="rotate-90" transform="translate(42) scale(-1 1)">
        <text x="21" y="22" textAnchor="middle" className="fill-gray-200 text-2xl font-bold rotate-90">
          {pct}%
        </text>
      </g>
    </svg>
  );
}

export default function App() {
  return (
    <div className="min-h-full p-6">
      <div className="card p-6">
        {/* Top bar */}
        <div className="mb-6 flex items-center justify-between">
          <div className="text-3xl font-bold tracking-tight">AthletiQ</div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-lg border border-subtle bg-surface hover:bg-[#121a22]">
              Connect Device
            </button>
            <div className="w-9 h-9 rounded-full bg-gray-700 border border-subtle" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-12 gap-5">
          {/* Recovery Index */}
          <div className="card col-span-12 md:col-span-4 p-6">
            <div className="flex items-center gap-6">
              <Ring value={78} />
              <div>
                <div className="text-sm text-gray-400">7 day</div>
                <SectionTitle>Recovery Index</SectionTitle>
                <p className="mt-2 text-gray-300">Sleep debt up, take an active recovery.</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              <Chip label="HRV" value="64 ms" />
              <Chip label="Resting HR" value="55 bpm" />
              <Chip label="Sleep" value="7h 12m" />
            </div>
            <button className="mt-5 w-full rounded-lg bg-electric/90 hover:bg-electric text-white py-3 font-medium">
              Today’s Plan
            </button>
          </div>

          {/* AI Coach unified wide panel */}
          <div className="card col-span-12 md:col-span-8 p-6 flex flex-col">
            <SectionTitle>AI Coach</SectionTitle>
            <div className="mt-4 flex flex-col gap-3 flex-1">
              <button className="self-start px-3 py-2 rounded-lg border border-subtle text-gray-200 bg-[#121a22] hover:bg-[#141e28]">
                How hard should I go today?
              </button>
              <button className="self-start px-3 py-2 rounded-lg border border-subtle text-gray-200 bg-[#121a22] hover:bg-[#141e28]">
                Why is my HRV down?
              </button>
              <div className="flex-1" />
              <div className="flex items-center gap-3">
                <input
                  className="w-full bg-transparent border border-subtle rounded-lg px-4 py-3 outline-none focus:border-electric/70"
                  placeholder="Ask about today’s training or recovery..."
                />
                <button className="px-4 py-3 rounded-lg bg-electric/90 hover:bg-electric text-white">→</button>
              </div>
            </div>
          </div>

          {/* Daily summary */}
          <div className="card col-span-12 md:col-span-4 p-6">
            <SectionTitle>Daily Summary</SectionTitle>
            <p className="mt-3 text-gray-300">
              Your HRV dipped 9% and sleep was slightly short. Aim for a low-moderate session or active recovery.
            </p>
            <button className="mt-4 text-electric hover:underline">Show details</button>
          </div>

          {/* Bottom metrics */}
          <div className="card col-span-12 md:col-span-8 grid md:grid-cols-3 gap-5 p-6">
            <div className="card p-5">
              <SectionTitle>Sleep</SectionTitle>
              <div className="mt-3 text-2xl font-semibold">7 h 12 m</div>
              <div className="mt-2 text-sm text-gray-400">Efficiency 91% • Consistency 80%</div>
              <div className="mt-4 text-sm text-cyan">● Connected</div>
            </div>

            <div className="card p-5">
              <SectionTitle>Weekly Workload</SectionTitle>
              <div className="mt-3 text-2xl font-semibold">5 / 6</div>
              <div className="text-sm text-gray-400">workouts this week</div>
              <div className="mt-4 text-sm text-electric">● Available</div>
            </div>

            <div className="card p-5">
              <SectionTitle>Recovery</SectionTitle>
              <div className="mt-3 text-2xl font-semibold">74</div>
              <div className="text-sm text-gray-400">Recovery Score</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
