import type { OrgPlan, UserRole, UserStatus } from "@/constants/roles";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  image?: string | null;
  enrollmentNumber?: string;
  organizationId: string;
  organizationSlug: string;
  organizationName: string;
  organizationPlan?: OrgPlan;
  organizationLogo?: string | null;
  organizationPrimaryColor?: string | null;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiSuccessResponse<T = unknown> {
  success: true;
  message: string;
  data: T;
  meta?: PaginationMeta;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: Array<{ field?: string; message: string }>;
}
