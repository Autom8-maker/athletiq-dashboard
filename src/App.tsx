import React from "react";
import MetricModal from "./components/MetricModal";
import SleepChart from "./components/charts/SleepChart";
import WorkloadChart from "./components/charts/WorkloadChart";
import RecoveryChart from "./components/charts/RecoveryChart";
import ReadinessRing from "./components/charts/ReadinessRing";
import RecoveryGauge from "./components/charts/RecoveryGauge";
import { mockToday, sleep7d, workload7d, recovery7d } from "./mockData";
import { usePanelQuery } from "./hooks/usePanelQuery";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-semibold tracking-tight">{children}</h2>;
}

function Chip({ label, value }: { label: string; value: string }) {
  return (
    <div className="card flex flex-col gap-1 px-4 py-3 cursor-default">
      <span className="text-xs text-gray-400">{label}</span>
      <span className="text-lg font-semibold">{value}</span>
    </div>
  );
}

export default function App() {
  const { panel, setPanel } = usePanelQuery();

  // URL-driven modal booleans (deep-linkable)
  const summaryOpen = panel === "summary";
  const sleepOpen = panel === "sleep";
  const workloadOpen = panel === "workload";
  const recoveryOpen = panel === "recovery";

  return (
    <div className="min-h-full p-6">
      <div className="card p-6">
        {/* Top bar */}
        <div className="mb-6 flex items-center justify-between">
          <div className="text-3xl font-bold tracking-tight">AthletIQ</div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPanel("connect")}
              className="px-4 py-2 rounded-lg border border-subtle bg-surface hover:bg-[#121a22]"
            >
              Connect Device
            </button>
            <div className="w-9 h-9 rounded-full bg-gray-700 border border-subtle" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-12 gap-5">
          {/* Readiness */}
          <div className="card col-span-12 md:col-span-4 p-6">
            <div className="flex items-center gap-6">
              <ReadinessRing value={mockToday.recoveryIndex} />
              <div>
                <div className="text-sm text-gray-400">7 day</div>
                <SectionTitle>Readiness</SectionTitle>
                <p className="mt-2 text-gray-300">
                  Sleep debt up, take an active recovery.
                </p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              <Chip label="HRV" value={`${mockToday.hrvMs} ms`} />
              <Chip label="Resting HR" value={`${mockToday.restingHr} bpm`} />
              <Chip label="Sleep" value={`${mockToday.sleep.durationHrs.toFixed(1)} h`} />
            </div>
            <button className="mt-5 w-full rounded-lg bg-electric/90 hover:bg-electric text-white py-3 font-medium">
              Today’s Plan
            </button>
          </div>

          {/* AI Coach */}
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

          {/* Daily Summary */}
          <div className="card col-span-12 md:col-span-4 p-6">
            <SectionTitle>Daily Summary</SectionTitle>
            <p className="mt-3 text-gray-300">{mockToday.summary}</p>
            <button
              onClick={() => setPanel("summary")}
              className="mt-4 text-electric hover:underline"
            >
              Show details
            </button>
          </div>

          {/* Bottom metrics row */}
          <div className="card col-span-12 md:col-span-8 grid md:grid-cols-3 gap-5 p-6">
            {/* Sleep card */}
            <button
              onClick={() => setPanel("sleep")}
              className="card p-5 text-left hover:bg-[#121a22]"
            >
              <SectionTitle>Sleep</SectionTitle>
              <div className="mt-3 text-2xl font-semibold">
                {mockToday.sleep.durationHrs.toFixed(1)} h
              </div>
              <div className="mt-2 text-sm text-gray-400">
                Efficiency {(mockToday.sleep.efficiency * 100).toFixed(0)}% • Consistency{" "}
                {(mockToday.sleep.consistency * 100).toFixed(0)}%
              </div>
              <div className="mt-4 text-sm text-cyan">● Connected</div>
            </button>

            {/* Workload card */}
            <button
              onClick={() => setPanel("workload")}
              className="card p-5 text-left hover:bg-[#121a22]"
            >
              <SectionTitle>Weekly Workload</SectionTitle>
              <div className="mt-3 text-2xl font-semibold">
                {mockToday.workload.completed} / {mockToday.workload.goal}
              </div>
              <div className="text-sm text-gray-400">workouts this week</div>
              <div className="mt-4 text-sm text-electric">● Available</div>
            </button>

            {/* ✅ Recovery card (centered gauge only) */}
            <div className="card p-5 flex flex-col items-center justify-center">
              <SectionTitle>Recovery</SectionTitle>
              <div className="mt-4">
                <RecoveryGauge value={mockToday.recoveryScore} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals (URL-driven) */}
      <MetricModal
        open={summaryOpen}
        title="Daily Summary — Details"
        onClose={() => setPanel(null)}
      >
        <p className="text-gray-300 mb-4">
          Today’s signals: HRV slightly down; sleep ~{mockToday.sleep.durationHrs.toFixed(1)}h; workload at{" "}
          {mockToday.workload.completed}/{mockToday.workload.goal}.
        </p>
        <div className="grid md:grid-cols-2 gap-5">
          <div className="card p-4">
            <h4 className="font-semibold mb-2">Sleep (7 days)</h4>
            <SleepChart data={sleep7d} />
          </div>
          <div className="card p-4">
            <h4 className="font-semibold mb-2">Recovery (7 days)</h4>
            <RecoveryChart data={recovery7d} />
          </div>
        </div>
      </MetricModal>

      <MetricModal
        open={sleepOpen}
        title="Sleep — 7-Day View"
        onClose={() => setPanel(null)}
      >
        <SleepChart data={sleep7d} />
      </MetricModal>

      <MetricModal
        open={workloadOpen}
        title="Weekly Workload — 7-Day View"
        onClose={() => setPanel(null)}
      >
        <WorkloadChart data={workload7d} />
      </MetricModal>

      <MetricModal
        open={recoveryOpen}
        title="Recovery — 7-Day View"
        onClose={() => setPanel(null)}
      >
        <RecoveryChart data={recovery7d} />
      </MetricModal>
    </div>
  );
}
