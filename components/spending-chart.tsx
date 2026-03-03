"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#8b5cf6", "#ec4899", "#3b82f6", "#6b7280"];
const CATEGORY_COLORS: Record<string, string> = {
  AI: "#8b5cf6",
  Design: "#ec4899",
  Dev: "#3b82f6",
  Other: "#6b7280",
};

interface ChartData {
  name: string;
  value: number;
}

interface SpendingChartProps {
  data: ChartData[];
}

export function SpendingChart({ data }: SpendingChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-[var(--muted-foreground)]">
        暂无数据
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={320}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={120}
          paddingAngle={3}
          dataKey="value"
          label={({ name, percent }: { name?: string; percent?: number }) =>
            `${name ?? ""} ${((percent ?? 0) * 100).toFixed(1)}%`
          }
        >
          {data.map((entry) => (
            <Cell
              key={entry.name}
              fill={CATEGORY_COLORS[entry.name] ?? COLORS[0]}
            />
          ))}
        </Pie>
        <Tooltip
          formatter={(value?: number) => [`$${(value ?? 0).toFixed(2)}`, "月支出"] as [string, string]}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
