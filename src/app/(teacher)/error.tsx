"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function TeacherError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Card className="mx-auto max-w-lg my-4 md:my-10">
      <CardContent className="p-4 md:p-6 text-center space-y-3 md:space-y-4">
        <div className="mx-auto flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertTriangle className="h-5 w-5 md:h-6 md:w-6" />
        </div>
        <div className="space-y-0.5 md:space-y-1">
          <h2 className="text-base md:text-lg font-semibold">Something went wrong</h2>
          <p className="text-xs md:text-sm text-muted-foreground">
            An unexpected error occurred while loading this page. Please try again.
          </p>
        </div>
        <Button onClick={reset}>
          <RotateCcw className="h-4 w-4" />
          Retry
        </Button>
      </CardContent>
    </Card>
  );
}
