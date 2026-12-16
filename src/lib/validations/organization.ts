import { z } from "zod";
import { ENROLLMENT_STATUS, ORG_PLANS, ORG_STATUSES } from "@/constants/roles";

export const orgSlugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2, "Organization code must be at least 2 characters")
  .max(64, "Organization code cannot exceed 64 characters")
  .regex(
    /^[a-z0-9][a-z0-9-]*[a-z0-9]$|^[a-z0-9]{2}$/,
    "Use lowercase letters, numbers, and hyphens only"
  );

const hexColorSchema = z
  .string()
  .trim()
  .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, "Enter a valid hex color (e.g. #2563eb)");

export const orgTrustMetricsSchema = z.object({
  ratingValue: z.coerce.number().min(1).max(5).optional(),
  reviewCount: z.coerce.number().int().min(0).max(10_000_000).optional(),
  ratingSource: z.string().trim().max(80).optional().or(z.literal("")),
  reviewUrl: z
    .string()
    .trim()
    .url("Enter a valid https review URL")
    .max(500)
    .optional()
    .or(z.literal("")),
  accreditationText: z.string().trim().max(140).optional().or(z.literal("")),
  verifiedBadgeLabel: z.string().trim().max(80).optional().or(z.literal("")),
});

export const orgTestimonialSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Student or parent name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),
  subtitle: z
    .string()
    .trim()
    .min(2, "Class, batch, or exam label is required")
    .max(140, "Subtitle cannot exceed 140 characters"),
  achievement: z
    .string()
    .trim()
    .max(100, "Achievement badge cannot exceed 100 characters")
    .optional()
    .or(z.literal("")),
  quote: z
    .string()
    .trim()
    .min(10, "Quote must be at least 10 characters")
    .max(600, "Quote cannot exceed 600 characters"),
  rating: z.coerce.number().int().min(1).max(5).optional(),
});

export const orgSettingsSchema = z.object({
  allowSelfRegistration: z.boolean().optional(),
  defaultEnrollmentStatus: z
    .enum([ENROLLMENT_STATUS.ACTIVE, ENROLLMENT_STATUS.SUSPENDED])
    .optional(),
  maxStudents: z.coerce.number().int().min(1).max(100000).optional(),
  maxTeachers: z.coerce.number().int().min(1).max(10000).optional(),
});

export const createOrgSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Organization name must be at least 2 characters")
      .max(120, "Organization name cannot exceed 120 characters"),
    slug: orgSlugSchema.optional().or(z.literal("")),
    customDomain: z.string().trim().toLowerCase().max(255).optional().or(z.literal("")),
    logo: z.string().trim().max(1000).optional().or(z.literal("")),
    favicon: z.string().trim().max(1000).optional().or(z.literal("")),
    primaryColor: hexColorSchema.optional().or(z.literal("")),
    secondaryColor: hexColorSchema.optional().or(z.literal("")),
    contactEmail: z
      .string()
      .trim()
      .email("Enter a valid contact email")
      .toLowerCase()
      .optional()
      .or(z.literal("")),
    phone: z.string().trim().max(30).optional().or(z.literal("")),
    address: z.string().trim().max(400).optional().or(z.literal("")),
    plan: z.enum(Object.values(ORG_PLANS) as [string, ...string[]]).optional(),
    adminName: z
      .string()
      .trim()
      .min(2, "Admin name must be at least 2 characters")
      .max(100),
    adminEmail: z
      .string()
      .trim()
      .email("Enter a valid admin email")
      .toLowerCase(),
    adminPassword: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(72, "Password cannot exceed 72 characters"),
    adminConfirmPassword: z.string().optional(),
  })
  .refine(
    (data) =>
      data.adminConfirmPassword === undefined ||
      data.adminPassword === data.adminConfirmPassword,
    {
      message: "Passwords do not match",
      path: ["adminConfirmPassword"],
    }
  );

export const updateOrgSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  slug: orgSlugSchema.optional(),
  customDomain: z.string().trim().toLowerCase().max(255).optional().or(z.literal("")),
  logo: z.string().trim().max(1000).optional().or(z.literal("")),
  favicon: z.string().trim().max(1000).optional().or(z.literal("")),
  primaryColor: hexColorSchema.optional().or(z.literal("")),
  secondaryColor: hexColorSchema.optional().or(z.literal("")),
  contactEmail: z
    .string()
    .trim()
    .email("Enter a valid contact email")
    .toLowerCase()
    .optional()
    .or(z.literal("")),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  address: z.string().trim().max(400).optional().or(z.literal("")),
  plan: z.enum(Object.values(ORG_PLANS) as [string, ...string[]]).optional(),
  status: z.enum(Object.values(ORG_STATUSES) as [string, ...string[]]).optional(),
  settings: orgSettingsSchema.optional(),
  testimonials: z.array(orgTestimonialSchema).max(12).optional(),
  trustMetrics: orgTrustMetricsSchema.optional(),
});

export const switchOrgSchema = z.object({
  organizationId: z.string().trim().optional(),
  organizationSlug: z.string().trim().toLowerCase().optional(),
});

export type CreateOrgInput = z.infer<typeof createOrgSchema>;
export type UpdateOrgInput = z.infer<typeof updateOrgSchema>;
export type SwitchOrgInput = z.infer<typeof switchOrgSchema>;
