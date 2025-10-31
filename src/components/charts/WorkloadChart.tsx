import React from "react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, CartesianGrid,
} from "recharts";
import FloatingTooltip from "../FloatingTooltip";

export default React.memo(function WorkloadChart({
  data,
}: { data: { day: string; load: number }[] }) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState<{ x: number; y: number }>();
  const [label, setLabel] = React.useState<string>();
  const [val, setVal] = React.useState<number>();
  const [xHover, setXHover] = React.useState<string | number | null>(null);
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
        setVal(data[i].load);
        setXHover(data[i].day); // vertical guideline x
      }
    });
  };

  const onLeave = () => {
    if (raf.current) cancelAnimationFrame(raf.current);
    setPos(undefined);
    setLabel(undefined);
    setVal(undefined);
    setXHover(null);
  };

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
            <linearGradient id="workloadFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="4%" stopColor="#7AE29B" stopOpacity={0.6} />
              <stop offset="96%" stopColor="#7AE29B" stopOpacity={0.06} />
            </linearGradient>
          </defs>

          <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
          <XAxis dataKey="day" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" hide />

          {/* Hidden tooltip for hit-testing; disable default cursor line */}
          <Tooltip content={<></>} wrapperStyle={{ display: "none" }} cursor={false} />

          {/* Series */}
          <Area
            type="monotone"
            dataKey="load"
            stroke="#7AE29B"
            fill="url(#workloadFill)"
            isAnimationActive={false}
            dot={false}
          />

          {/* Vertical hover guideline (last = on top) */}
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

      <FloatingTooltip pos={pos} title={label} lines={[{ label: "load", value: val ?? "-" }]} />
    </div>
  );
});
