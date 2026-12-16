"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";
import type { TeacherAnalyticsV2Data } from "@/services/analytics";

const LazyTeacherAnalyticsV2 = dynamic(
  () =>
    import("@/components/teacher/teacher-analytics-v2").then(
      (mod) => mod.TeacherAnalyticsV2
    ),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-80 w-full rounded-2xl" />
      </div>
    ),
  }
);

export function TeacherAnalyticsV2Loader({
  initialData,
}: {
  initialData: TeacherAnalyticsV2Data;
}) {
  return <LazyTeacherAnalyticsV2 initialData={initialData} />;
}
