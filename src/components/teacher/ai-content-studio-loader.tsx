"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";
import type {
  StudioChapterOption,
  StudioClassOption,
  StudioSubjectOption,
} from "@/components/teacher/ai-content-studio";
import type { AiQuotaSnapshot } from "@/lib/ai/types";

const LazyAiContentStudio = dynamic(
  () =>
    import("@/components/teacher/ai-content-studio").then(
      (mod) => mod.AiContentStudio
    ),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full rounded-2xl" />
        <div className="grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-96 w-full rounded-2xl" />
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
      </div>
    ),
  }
);

export function AiContentStudioLoader(props: {
  classes: StudioClassOption[];
  subjects: StudioSubjectOption[];
  chapters: StudioChapterOption[];
  organizationName: string;
  organizationSlug: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialJobs: any[];
  initialQuota: AiQuotaSnapshot;
  initialClassId: string;
  initialSubjectId: string;
  initialChapterId: string;
  initialBoard: string;
  initialMode: "BATCH_SYLLABUS" | "CONTENT_STUDIO" | "LESSON_PLANNER";
}) {
  return <LazyAiContentStudio {...props} />;
}
