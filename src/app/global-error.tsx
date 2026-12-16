"use client";

import { useEffect } from "react";
import { reportError } from "@/lib/observability/telemetry";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void reportError(error, { route: "global", digest: error.digest });
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900 p-4">
        <div className="max-w-md w-full rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm space-y-3">
          <h2 className="text-lg font-bold">Something went wrong</h2>
          <p className="text-sm text-slate-600">
            An unexpected error occurred while rendering this page.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700 cursor-pointer"
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
