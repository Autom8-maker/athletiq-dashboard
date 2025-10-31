// src/components/AiCoach.tsx
import React from "react";
import { mockToday } from "../mockData";

type Snapshot = {
  readiness: number;
  sleep: { durationHrs: number; efficiency: number; consistency: number };
  recovery: { score: number; hrvMs: number; restingHr: number };
  workload: { completed: number; goal: number };
};

const API = process.env.REACT_APP_AI_URL || "";

export default function AiCoach() {
  const [input, setInput] = React.useState("");
  const [reply, setReply] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  async function ask(message?: string) {
    if (!API) {
      setReply("(Config error) REACT_APP_AI_URL is missing");
      return;
    }
    const text = (message ?? input).trim();
    if (!text) return;

    const dataSnapshot: Snapshot = {
      readiness: mockToday.recoveryIndex,
      sleep: mockToday.sleep,
      recovery: {
        score: mockToday.recoveryScore,
        hrvMs: mockToday.hrvMs,
        restingHr: mockToday.restingHr,
      },
      workload: mockToday.workload,
    };

    setLoading(true);
    setReply("");

    try {
      const res = await fetch(`${API}/api/coach`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, dataSnapshot }),
      });

      if (!res.ok || !res.body) {
        const errText = await res.text().catch(() => "");
        setReply(`(HTTP ${res.status}) ${errText || "No response body"}`);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        setReply((r) => r + decoder.decode(value));
      }
    } catch (e: any) {
      setReply(`(Network error) ${e?.message || String(e)}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-4 flex flex-col gap-3">
      {/* Suggestion buttons */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => {
            setInput("How hard should I go today?");
            ask("How hard should I go today?");
          }}
          className="px-3 py-2 rounded-lg border border-subtle text-gray-200 bg-[#121a22] hover:bg-[#141e28]"
        >
          How hard should I go today?
        </button>
        <button
          onClick={() => {
            setInput("Why is my HRV down?");
            ask("Why is my HRV down?");
          }}
          className="px-3 py-2 rounded-lg border border-subtle text-gray-200 bg-[#121a22] hover:bg-[#141e28]"
        >
          Why is my HRV down?
        </button>
      </div>

      {/* Input + send */}
      <div className="flex items-center gap-3">
        <input
          className="w-full bg-transparent border border-subtle rounded-lg px-4 py-3 outline-none focus:border-electric/70"
          placeholder="Ask about today’s training or recovery..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !loading) ask();
          }}
        />
        <button
          onClick={() => ask()}
          disabled={loading}
          className="px-4 py-3 rounded-lg bg-electric/90 hover:bg-electric text-white disabled:opacity-60"
        >
          {loading ? "…" : "→"}
        </button>
      </div>

      {/* Live reply */}
      {reply && (
        <div className="mt-2 whitespace-pre-wrap text-gray-200 rounded-lg border border-white/10 p-3 bg-black/20">
          {reply}
          {loading ? "▌" : ""}
        </div>
      )}
    </div>
  );
}
