import type { DefaultSession } from "next-auth";
import type { UserRole, UserStatus } from "@/constants/roles";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: UserRole;
      status: UserStatus;
      enrollmentNumber?: string;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: UserRole;
    status: UserStatus;
    enrollmentNumber?: string;
  }
}
