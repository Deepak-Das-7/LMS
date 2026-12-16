"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUiLocale } from "@/components/common/locale-provider";

export interface TeacherTestStat {
  testTitle: string;
  avgPercentage: number;
  attempts: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value?: number;
    payload?: TeacherTestStat;
  }>;
}

function TeacherChartTooltip({ active, payload }: CustomTooltipProps) {
  const { tp } = useUiLocale();
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  const val = Number(payload[0]?.value ?? 0);

  return (
    <div className="rounded-2xl border border-border/80 bg-popover/95 px-4 py-3 text-popover-foreground shadow-xl backdrop-blur-md">
      <p className="text-xs font-semibold max-w-[220px] leading-snug">
        {item?.testTitle || "Test"}
      </p>
      <div className="mt-2 flex items-center gap-3 text-xs">
        <span className="inline-flex items-center gap-1.5 font-bold text-primary">
          <span className="h-2 w-2 rounded-full bg-primary" />
          {tp("teacherChartTooltipAvg", { avg: val.toFixed(1) })}
        </span>
        {item?.attempts !== undefined ? (
          <span className="text-muted-foreground">
            {item.attempts === 1
              ? tp("teacherChartAttemptSingle")
              : tp("teacherChartAttemptPlural", { count: item.attempts })}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export function TeacherAnalyticsChart({ data }: { data: TeacherTestStat[] }) {
  const { tp } = useUiLocale();
  const overallAvg =
    data.length > 0
      ? data.reduce((sum, d) => sum + d.avgPercentage, 0) / data.length
      : 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-1.5 md:pb-2">
        <div className="min-w-0">
          <CardTitle className="flex items-center gap-1.5">
            <BarChart3 className="h-3.5 w-3.5 text-primary shrink-0 md:hidden" />
            <span className="truncate">{tp("teacherChartTitle")}</span>
          </CardTitle>
          <p className="text-[11px] md:text-xs text-muted-foreground mt-0.5 md:mt-1 line-clamp-1 md:line-clamp-none">
            {tp("teacherChartSubtitle")}
          </p>
        </div>
        {data.length > 0 ? (
          <Badge variant="secondary" className="rounded-full px-2 md:px-3 shrink-0">
            {tp("teacherChartAvgBadge", { avg: overallAvg.toFixed(1) })}
          </Badge>
        ) : null}
      </CardHeader>
      <CardContent className="pt-1 md:pt-2">
        {data.length === 0 ? (
          <p className="text-xs md:text-sm text-muted-foreground py-6 md:py-10 text-center">
            {tp("teacherChartEmpty")}
          </p>
        ) : (
          <div className="h-48 md:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 14, right: 16, left: -12, bottom: 8 }}
              >
                <defs>
                  <linearGradient
                    id="teacherBarGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.95} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0.75} />
                  </linearGradient>
                  <linearGradient
                    id="teacherBarGradientHover"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={1} />
                    <stop offset="100%" stopColor="#4f46e5" stopOpacity={0.95} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  vertical={false}
                  stroke="currentColor"
                  strokeOpacity={0.08}
                  strokeDasharray="4 4"
                />
                <XAxis
                  dataKey="testTitle"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "currentColor", opacity: 0.65 }}
                  interval={0}
                  dy={6}
                  tickFormatter={(v: string) =>
                    v.length > 16 ? `${v.slice(0, 16)}…` : v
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
                    fill: "rgba(59, 130, 246, 0.08)",
                    radius: 12,
                  }}
                  content={<TeacherChartTooltip />}
                />
                <Bar
                  dataKey="avgPercentage"
                  fill="url(#teacherBarGradient)"
                  radius={[12, 12, 6, 6]}
                  maxBarSize={46}
                  animationDuration={650}
                  animationEasing="ease-out"
                  activeBar={{
                    fill: "url(#teacherBarGradientHover)",
                    stroke: "#93c5fd",
                    strokeWidth: 2,
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
