import React from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, CartesianGrid,
} from "recharts";
import FloatingTooltip from "../FloatingTooltip";

type RecoveryPoint = { date?: string; day?: string; score: number };
type Props = { data: RecoveryPoint[] };

export default React.memo(function RecoveryChart({ data }: Props) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState<{ x: number; y: number }>();
  const [label, setLabel] = React.useState<string>();
  const [val, setVal] = React.useState<number>();
  const [xHover, setXHover] = React.useState<string | number | null>(null);
  const raf = React.useRef<number | null>(null);

  // Use whichever key exists in the dataset
  const xKey: "date" | "day" = React.useMemo(() => {
    if (data && data.length && typeof data[0]?.date === "string") return "date";
    return "day";
  }, [data]);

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
        const pt = data[i];
        const lbl = (pt as any)[xKey] as string | undefined;
        setLabel(lbl);
        setVal(pt.score);
        setXHover(lbl ?? null);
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
        <LineChart
          data={data}
          margin={{ top: 28, right: 24, bottom: 8, left: 28 }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
          <XAxis dataKey={xKey} stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" hide />
          <Tooltip content={<></>} wrapperStyle={{ display: "none" }} cursor={false} />

          <Line
            type="monotone"
            dataKey="score"
            dot={false}
            stroke="#9AA9FF"
            strokeWidth={2}
            isAnimationActive={false}
          />

          {xHover != null && (
            <ReferenceLine
              x={xHover}
              stroke="rgba(255,255,255,0.25)"
              strokeDasharray="3 3"
              ifOverflow="extendDomain"
            />
          )}
        </LineChart>
      </ResponsiveContainer>

      <FloatingTooltip pos={pos} title={label} lines={[{ label: "score", value: val ?? "-" }]} />
    </div>
  );
});
