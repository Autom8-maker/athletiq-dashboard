import React from "react";
import { ReferenceLine } from "recharts";

type XVal = string | number | Date;

export default function HoverGuideline<T extends Record<string, any>>({
  data,
  xKey,
  index,
  stroke = "rgba(255,255,255,0.25)",
  xAccessor,
  dash = "3 3",
}: {
  data: T[];
  xKey?: keyof T;                // optional if using xAccessor
  index: number | null | undefined;
  stroke?: string;
  xAccessor?: (d: T) => XVal;    // alternate way to read x
  dash?: string;
}) {
  if (index == null || index < 0 || index >= data.length) return null;

  const item = data[index];
  const xVal = xAccessor ? xAccessor(item) : (xKey ? item[xKey] : undefined);
  if (xVal == null) return null;

  return (
    <ReferenceLine
      x={xVal as any}
      stroke={stroke}
      strokeDasharray={dash}
      ifOverflow="extendDomain"
    />
  );
}
