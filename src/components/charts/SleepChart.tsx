import React from "react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine,
} from "recharts";
import FloatingTooltip from "../FloatingTooltip";

export default React.memo(function SleepChart({
  data,
}: { data: { day: string; hours: number }[] }) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState<{ x: number; y: number }>();
  const [label, setLabel] = React.useState<string>();
  const [val, setVal] = React.useState<number>();
  const [xHover, setXHover] = React.useState<string | number | null>(null); // ⬅️ hovered x for guideline
  const raf = React.useRef<number | null>(null);

  const onMove = (e: any) => {
    if (!e || !wrapRef.current) return;
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const rect = wrapRef.current!.getBoundingClientRect();
      const x = rect.left + (e.chartX ?? 0) + window.scrollX;
      const y = rect.top + (e.chartY ?? 0) + window.scrollY;
      setPos({ x, y });

      const i = e.activeTooltipIndex as number | undefined;
      if (i != null && data[i]) {
        setLabel(data[i].day);
        setVal(data[i].hours);
        setXHover(data[i].day); // ⬅️ capture x for vertical line
      }
    });
  };

  const onLeave = () => {
    if (raf.current) cancelAnimationFrame(raf.current);
    setPos(undefined);
    setLabel(undefined);
    setVal(undefined);
    setXHover(null); // ⬅️ hide guideline
  };

  // Clean up RAF on unmount (nice to have)
  React.useEffect(() => {
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div ref={wrapRef} className="h-56 relative">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 28, right: 24, bottom: 8, left: 28 }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          <defs>
            <linearGradient id="sleep" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.05} />
            </linearGradient>
          </defs>

          <XAxis dataKey="day" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" domain={[0, 9]} />

          {/* Hidden tooltip enables hit-testing + activeTooltipIndex */}
          <Tooltip content={<></>} wrapperStyle={{ display: "none" }} cursor={false} />

          {/* Horizontal target line (your original) */}
          <ReferenceLine y={8} stroke="#22D3EE" strokeDasharray="4 4" />

          {/* Series */}
          <Area
            type="monotone"
            dataKey="hours"
            stroke="#3B82F6"
            fill="url(#sleep)"
            isAnimationActive={false}
            dot={false}
          />

          {/* ⬅️ Vertical hover guideline — placed last so it draws on top */}
          {xHover != null && (
            <ReferenceLine
              x={xHover}
              stroke="rgba(255,255,255,0.25)"
              strokeDasharray="3 3"
              ifOverflow="extendDomain"
            />
          )}
        </AreaChart>
      </ResponsiveContainer>

      <FloatingTooltip pos={pos} title={label} lines={[{ label: "hours", value: val ?? "-" }]} />
    </div>
  );
});