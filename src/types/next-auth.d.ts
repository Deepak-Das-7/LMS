import type { DefaultSession } from "next-auth";
import type { OrgPlan, UserRole, UserStatus } from "@/constants/roles";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: UserRole;
      status: UserStatus;
      enrollmentNumber?: string;
      organizationId: string;
      organizationSlug: string;
      organizationName: string;
      organizationPlan?: OrgPlan;
      organizationLogo?: string | null;
      organizationPrimaryColor?: string | null;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: UserRole;
    status: UserStatus;
    enrollmentNumber?: string;
    organizationId: string;
    organizationSlug: string;
    organizationName: string;
    organizationPlan?: OrgPlan;
    organizationLogo?: string | null;
    organizationPrimaryColor?: string | null;
  }
}
