"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUiLocale } from "@/components/common/locale-provider";

export interface StudentScorePoint {
  label: string;
  percentage: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value?: number;
    payload?: StudentScorePoint;
  }>;
}

function StudentChartTooltip({ active, payload }: CustomTooltipProps) {
  const { tp } = useUiLocale();
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  const val = Number(payload[0]?.value ?? 0);

  return (
    <div className="rounded-2xl border border-border/80 bg-popover/95 px-4 py-3 text-popover-foreground shadow-xl backdrop-blur-md">
      <p className="text-xs font-semibold max-w-[210px] leading-snug">
        {item?.label || "Test"}
      </p>
      <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
        <span className="h-2 w-2 rounded-full bg-primary" />
        {tp("studentChartScoreLabel", { pct: val.toFixed(1) })}
      </p>
    </div>
  );
}

export function StudentProgressChart({ data }: { data: StudentScorePoint[] }) {
  const { tp } = useUiLocale();
  const latest = data.length > 0 ? data[data.length - 1].percentage : null;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-1.5 md:pb-2">
        <div className="min-w-0">
          <CardTitle>
            <TrendingUp className="mr-1.5 inline-block h-4 w-4 align-[-0.15em] text-emerald-500" aria-hidden="true" />
            {tp("studentChartTitle")}
          </CardTitle>
          <p className="text-[11px] md:text-xs line-clamp-1 text-muted-foreground mt-0.5 md:mt-1">
            {tp("studentChartSubtitle")}
          </p>
        </div>
        {latest !== null ? (
          <Badge variant="secondary" className="rounded-full px-2.5 md:px-3 shrink-0">
            {tp("studentChartLatestBadge", { pct: latest.toFixed(1) })}
          </Badge>
        ) : null}
      </CardHeader>
      <CardContent className="pt-1 md:pt-2">
        {data.length === 0 ? (
          <p className="text-xs md:text-sm text-muted-foreground py-6 md:py-10 text-center">
            {tp("studentChartEmpty")}
          </p>
        ) : (
          <div className="h-44 md:h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{ top: 14, right: 18, left: -12, bottom: 8 }}
              >
                <defs>
                  <linearGradient
                    id="studentScoreGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.38} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  vertical={false}
                  stroke="currentColor"
                  strokeOpacity={0.08}
                  strokeDasharray="4 4"
                />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "currentColor", opacity: 0.65 }}
                  dy={6}
                  tickFormatter={(v: string) =>
                    v.length > 14 ? `${v.slice(0, 14)}…` : v
                  }
                />
                <YAxis
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "currentColor", opacity: 0.65 }}
                  unit="%"
                />
                <Tooltip
                  cursor={{
                    stroke: "#3b82f6",
                    strokeWidth: 1.5,
                    strokeDasharray: "4 4",
                  }}
                  content={<StudentChartTooltip />}
                />
                <Area
                  type="monotone"
                  dataKey="percentage"
                  stroke="#2563eb"
                  strokeWidth={3}
                  fill="url(#studentScoreGradient)"
                  animationDuration={650}
                  animationEasing="ease-out"
                  dot={{
                    r: 4,
                    strokeWidth: 2,
                    fill: "#ffffff",
                    stroke: "#2563eb",
                  }}
                  activeDot={{
                    r: 7,
                    strokeWidth: 3,
                    stroke: "#ffffff",
                    fill: "#2563eb",
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
