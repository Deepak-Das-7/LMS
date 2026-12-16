import { ORG_PLANS, type OrgPlan } from "@/constants/roles";

export interface PlanQuotaCapabilities {
  plan: OrgPlan;
  label: string;
  maxStudents: number;
  maxTeachers: number;
  dailyAiRequests: number;
  webhooksAllowed: boolean;
  apiKeysAllowed: boolean;
  customDomainAllowed: boolean;
}

export const PLAN_CAPABILITIES: Record<OrgPlan, PlanQuotaCapabilities> = {
  [ORG_PLANS.FREE]: {
    plan: ORG_PLANS.FREE,
    label: "Free Starter",
    maxStudents: 500,
    maxTeachers: 25,
    dailyAiRequests: 120,
    webhooksAllowed: true,
    apiKeysAllowed: true,
    customDomainAllowed: false,
  },
  [ORG_PLANS.PRO]: {
    plan: ORG_PLANS.PRO,
    label: "Pro Institute",
    maxStudents: 2000,
    maxTeachers: 100,
    dailyAiRequests: 500,
    webhooksAllowed: true,
    apiKeysAllowed: true,
    customDomainAllowed: true,
  },
  [ORG_PLANS.ENTERPRISE]: {
    plan: ORG_PLANS.ENTERPRISE,
    label: "Enterprise Campus",
    maxStudents: 10000,
    maxTeachers: 500,
    dailyAiRequests: 2500,
    webhooksAllowed: true,
    apiKeysAllowed: true,
    customDomainAllowed: true,
  },
};

export function getPlanCapabilities(plan?: OrgPlan | null): PlanQuotaCapabilities {
  if (plan && plan in PLAN_CAPABILITIES) {
    return PLAN_CAPABILITIES[plan];
  }
  return PLAN_CAPABILITIES[ORG_PLANS.FREE];
}
