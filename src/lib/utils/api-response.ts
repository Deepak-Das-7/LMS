import { NextResponse } from "next/server";
import { ZodError } from "zod";
import type { PaginationMeta } from "@/types";

export function ok<T>(
  data: T,
  message = "Success",
  status = 200,
  meta?: PaginationMeta
) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
      ...(meta ? { meta } : {}),
    },
    { status }
  );
}

export function created<T>(data: T, message = "Resource created successfully") {
  return ok(data, message, 201);
}

export function fail(
  message = "Something went wrong",
  status = 400,
  errors: Array<{ field?: string; message: string }> = []
) {
  return NextResponse.json(
    {
      success: false,
      message,
      errors,
    },
    { status }
  );
}

export function handleApiError(error: unknown) {
  if (error instanceof ZodError) {
    return fail(
      "Validation failed",
      400,
      error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }))
    );
  }

  if (error instanceof ApiHttpError) {
    return fail(error.message, error.status, error.errors);
  }

  // Handle MongoDB duplicate key errors cleanly without leaking schema internals
  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code: number }).code === 11000
  ) {
    return fail("A record with this unique value already exists", 409);
  }

  console.error("[API_ERROR]", error);
  return fail("An unexpected error occurred", 500);
}

export class ApiHttpError extends Error {
  status: number;
  errors: Array<{ field?: string; message: string }>;

  constructor(
    message: string,
    status = 400,
    errors: Array<{ field?: string; message: string }> = []
  ) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}
