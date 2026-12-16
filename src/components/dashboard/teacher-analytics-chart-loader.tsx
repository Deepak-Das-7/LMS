"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";
import type { TeacherTestStat } from "@/components/dashboard/teacher-analytics-chart";

const LazyTeacherAnalyticsChart = dynamic(
  () =>
    import("@/components/dashboard/teacher-analytics-chart").then(
      (mod) => mod.TeacherAnalyticsChart
    ),
  {
    ssr: false,
    loading: () => <Skeleton className="h-72 w-full rounded-2xl" />,
  }
);

export function TeacherAnalyticsChartLoader({
  data,
}: {
  data: TeacherTestStat[];
}) {
  return <LazyTeacherAnalyticsChart data={data} />;
}
