export const ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN: "ADMIN",
  TEACHER: "TEACHER",
  STUDENT: "STUDENT",
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];

export const USER_STATUS = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
} as const;

export type UserStatus = (typeof USER_STATUS)[keyof typeof USER_STATUS];

export const ENTITY_STATUS = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
} as const;

export type EntityStatus = (typeof ENTITY_STATUS)[keyof typeof ENTITY_STATUS];

export const ENROLLMENT_STATUS = {
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  COMPLETED: "COMPLETED",
} as const;

export type EnrollmentStatus =
  (typeof ENROLLMENT_STATUS)[keyof typeof ENROLLMENT_STATUS];

export const NOTE_TYPES = {
  PDF: "PDF",
  HTML: "HTML",
} as const;

export type NoteType = (typeof NOTE_TYPES)[keyof typeof NOTE_TYPES];

export const QUESTION_TYPES = {
  MCQ: "MCQ",
  TRUE_FALSE: "TRUE_FALSE",
  MULTI_SELECT: "MULTI_SELECT",
  
} as const;

export type QuestionType =
  (typeof QUESTION_TYPES)[keyof typeof QUESTION_TYPES];

export const DIFFICULTY_LEVELS = {
  EASY: "EASY",
  MEDIUM: "MEDIUM",
  HARD: "HARD",
} as const;

export type DifficultyLevel =
  (typeof DIFFICULTY_LEVELS)[keyof typeof DIFFICULTY_LEVELS];

export const TEST_STATUS = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
  ARCHIVED: "ARCHIVED",
} as const;

export type TestStatus = (typeof TEST_STATUS)[keyof typeof TEST_STATUS];

export const ATTEMPT_STATUS = {
  IN_PROGRESS: "IN_PROGRESS",
  SUBMITTED: "SUBMITTED",
  AUTO_SUBMITTED: "AUTO_SUBMITTED",
} as const;

export type AttemptStatus =
  (typeof ATTEMPT_STATUS)[keyof typeof ATTEMPT_STATUS];

export const NOTIFICATION_TYPES = {
  NOTE: "NOTE",
  VIDEO: "VIDEO",
  BOOK: "BOOK",
  TEST: "TEST",
  RESULT: "RESULT",
  SYSTEM: "SYSTEM",
} as const;

export type NotificationType =
  (typeof NOTIFICATION_TYPES)[keyof typeof NOTIFICATION_TYPES];

export const ORG_PLANS = {
  FREE: "FREE",
  PRO: "PRO",
  ENTERPRISE: "ENTERPRISE",
} as const;

export type OrgPlan = (typeof ORG_PLANS)[keyof typeof ORG_PLANS];

export const ORG_STATUSES = {
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  PENDING: "PENDING",
} as const;

export const REVISION_CONFIDENCE = {
  NEEDS_REVISION: "NEEDS_REVISION",
  PRACTICED: "PRACTICED",
  MASTERED: "MASTERED",
} as const;

export type RevisionConfidence =
  (typeof REVISION_CONFIDENCE)[keyof typeof REVISION_CONFIDENCE];

export type OrgStatus = (typeof ORG_STATUSES)[keyof typeof ORG_STATUSES];

export const ORG_SLUG_COOKIE = "lms_org_slug";
export const ORG_SLUG_HEADER = "x-org-slug";

export const ORG_ADMIN_ROLES: UserRole[] = [ROLES.SUPER_ADMIN, ROLES.ADMIN];
export const STAFF_ROLES: UserRole[] = [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.TEACHER];
