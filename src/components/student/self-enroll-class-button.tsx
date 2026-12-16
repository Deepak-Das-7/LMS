"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function SelfEnrollClassButton({
  classId,
  classNameLabel,
  requiresApproval = false,
}: {
  classId: string;
  classNameLabel: string;
  requiresApproval?: boolean;
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  async function handleJoin() {
    setSubmitting(true);
    try {
      const res = await fetch("/api/enrollments/self", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classId }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not enroll in class");
        return;
      }
      toast.success(
        payload.message ||
          (requiresApproval
            ? `Enrollment requested for ${classNameLabel}`
            : `Enrolled in ${classNameLabel}`)
      );
      router.refresh();
    } catch {
      toast.error("Network error while enrolling");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Button
      type="button"
      size="sm"
      className="w-full"
      disabled={submitting}
      onClick={() => void handleJoin()}
    >
      {submitting ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Plus className="h-4 w-4" />
      )}
      {submitting
        ? "Submitting..."
        : requiresApproval
          ? "Request Access"
          : "Join Class"}
    </Button>
  );
}
