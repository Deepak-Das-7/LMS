import { Skeleton } from "@/components/ui/skeleton";

export default function TeacherLoading() {
  return (
    <div className="space-y-3 md:space-y-6">
      <div className="space-y-1.5 md:space-y-2">
        <Skeleton className="h-6 md:h-8 w-48 md:w-64" />
        <Skeleton className="h-3.5 md:h-4 w-72 md:w-96 max-w-full" />
      </div>
      <div className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
        <Skeleton className="h-20 md:h-28 w-full" />
        <Skeleton className="h-20 md:h-28 w-full" />
        <Skeleton className="h-20 md:h-28 w-full" />
        <Skeleton className="h-20 md:h-28 w-full" />
      </div>
      <Skeleton className="h-48 md:h-72 w-full" />
    </div>
  );
}
