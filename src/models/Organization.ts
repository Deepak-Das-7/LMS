import mongoose, { Schema, type Document, type Model } from "mongoose";
import {
  ENROLLMENT_STATUS,
  ORG_PLANS,
  ORG_STATUSES,
  type EnrollmentStatus,
  type OrgPlan,
  type OrgStatus,
} from "@/constants/roles";

export interface IOrganizationTestimonial {
  name: string;
  subtitle: string;
  achievement?: string;
  quote: string;
  rating?: number;
}

export interface IOrganizationTrustMetrics {
  ratingValue?: number;
  reviewCount?: number;
  ratingSource?: string;
  reviewUrl?: string;
  accreditationText?: string;
  verifiedBadgeLabel?: string;
}

export interface IOrganizationSettings {
  allowSelfRegistration: boolean;
  defaultEnrollmentStatus: EnrollmentStatus;
  maxStudents: number;
  maxTeachers: number;
}

export interface IOrganization extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  customDomain?: string;
  logo?: string;
  favicon?: string;
  primaryColor: string;
  secondaryColor: string;
  contactEmail?: string;
  phone?: string;
  address?: string;
  plan: OrgPlan;
  status: OrgStatus;
  settings: IOrganizationSettings;
  testimonials?: IOrganizationTestimonial[];
  trustMetrics?: IOrganizationTrustMetrics;
  ownerId?: mongoose.Types.ObjectId;
  createdBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const ORG_DEFAULT_SETTINGS: IOrganizationSettings = {
  allowSelfRegistration: true,
  defaultEnrollmentStatus: ENROLLMENT_STATUS.ACTIVE,
  maxStudents: 500,
  maxTeachers: 25,
};

const OrganizationSettingsSchema = new Schema<IOrganizationSettings>(
  {
    allowSelfRegistration: {
      type: Boolean,
      default: true,
      required: true,
    },
    defaultEnrollmentStatus: {
      type: String,
      enum: [ENROLLMENT_STATUS.ACTIVE, ENROLLMENT_STATUS.SUSPENDED],
      default: ENROLLMENT_STATUS.ACTIVE,
      required: true,
    },
    maxStudents: {
      type: Number,
      default: 500,
      min: 1,
      required: true,
    },
    maxTeachers: {
      type: Number,
      default: 25,
      min: 1,
      required: true,
    },
  },
  { _id: false }
);

const OrganizationTestimonialSchema = new Schema<IOrganizationTestimonial>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    subtitle: {
      type: String,
      required: true,
      trim: true,
      maxlength: 140,
    },
    achievement: {
      type: String,
      trim: true,
      maxlength: 100,
    },
    quote: {
      type: String,
      required: true,
      trim: true,
      maxlength: 600,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5,
    },
  },
  { _id: false }
);

const OrganizationTrustMetricsSchema = new Schema<IOrganizationTrustMetrics>(
  {
    ratingValue: {
      type: Number,
      min: 1,
      max: 5,
    },
    reviewCount: {
      type: Number,
      min: 0,
    },
    ratingSource: {
      type: String,
      trim: true,
      maxlength: 80,
    },
    reviewUrl: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    accreditationText: {
      type: String,
      trim: true,
      maxlength: 140,
    },
    verifiedBadgeLabel: {
      type: String,
      trim: true,
      maxlength: 80,
    },
  },
  { _id: false }
);

const OrganizationSchema = new Schema<IOrganization>(
  {
    name: {
      type: String,
      required: [true, "Organization name is required"],
      trim: true,
      minlength: [2, "Organization name must be at least 2 characters"],
      maxlength: [120, "Organization name cannot exceed 120 characters"],
    },
    slug: {
      type: String,
      required: [true, "Organization slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[a-z0-9][a-z0-9-]*[a-z0-9]$|^[a-z0-9]{2}$/,
        "Slug must be lowercase alphanumeric with hyphens",
      ],
    },
    customDomain: {
      type: String,
      lowercase: true,
      trim: true,
      unique: true,
      sparse: true,
    },
    logo: {
      type: String,
      trim: true,
    },
    favicon: {
      type: String,
      trim: true,
    },
    primaryColor: {
      type: String,
      default: "#2563eb",
      trim: true,
    },
    secondaryColor: {
      type: String,
      default: "#1e40af",
      trim: true,
    },
    contactEmail: {
      type: String,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30,
    },
    address: {
      type: String,
      trim: true,
      maxlength: 400,
    },
    plan: {
      type: String,
      enum: Object.values(ORG_PLANS),
      default: ORG_PLANS.FREE,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(ORG_STATUSES),
      default: ORG_STATUSES.ACTIVE,
      required: true,
    },
    settings: {
      type: OrganizationSettingsSchema,
      default: () => ({ ...ORG_DEFAULT_SETTINGS }),
      required: true,
    },
    testimonials: {
      type: [OrganizationTestimonialSchema],
      default: undefined,
    },
    trustMetrics: {
      type: OrganizationTrustMetricsSchema,
      default: undefined,
    },
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

OrganizationSchema.index({ status: 1, name: 1 });

export const Organization: Model<IOrganization> =
  mongoose.models.Organization ||
  mongoose.model<IOrganization>("Organization", OrganizationSchema);
