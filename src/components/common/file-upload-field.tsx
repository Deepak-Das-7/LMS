"use client";

import { useState } from "react";
import { FileCheck2, Loader2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export interface UploadedFileValue {
  fileKey: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
}

interface FileUploadFieldProps {
  label: string;
  category: "notes" | "books" | "thumbnails" | "questions" | "avatars";
  accept: string;
  value?: UploadedFileValue | null;
  onUploaded: (meta: UploadedFileValue) => void;
  helperText?: string;
}

export function FileUploadField({
  label,
  category,
  accept,
  value,
  onUploaded,
  helperText,
}: FileUploadFieldProps) {
  const [uploading, setUploading] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("category", category);

      const res = await fetch("/api/uploads", {
        method: "POST",
        body: formData,
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Upload failed");
        return;
      }

      onUploaded(payload.data);
      toast.success("File uploaded");
    } catch {
      toast.error("Network error during upload");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="space-y-2 max-md:space-y-1">
      <Label className="max-md:text-xs">{label}</Label>
      <div className="flex flex-wrap items-center gap-3 max-md:gap-2 rounded-lg border border-dashed border-border p-3 max-md:p-2 bg-muted/30">
        <label className="cursor-pointer">
          <input
            type="file"
            accept={accept}
            onChange={handleFileChange}
            className="hidden"
            disabled={uploading}
          />
          <Button type="button" variant="outline" size="sm" asChild>
            <span>
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              {uploading ? "Uploading..." : value ? "Replace File" : "Choose File"}
            </span>
          </Button>
        </label>

        {value ? (
          <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
            <FileCheck2 className="h-4 w-4 shrink-0" />
            <span className="font-medium truncate max-w-[220px]">
              {value.fileName}
            </span>
            <span className="text-muted-foreground">
              ({Math.max(1, Math.round(value.fileSize / 1024))} KB)
            </span>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">
            {helperText || "No file uploaded yet"}
          </span>
        )}
      </div>
    </div>
  );
}
