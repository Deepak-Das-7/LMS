import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db/connect";
import { User, type IUser } from "@/models/User";
import { Organization, type IOrganization } from "@/models/Organization";
import { loginSchema } from "@/lib/validations/auth";
import {
  ORG_SLUG_COOKIE,
  ORG_STATUSES,
  ROLES,
  USER_STATUS,
  type OrgPlan,
  type UserRole,
  type UserStatus,
} from "@/constants/roles";

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        organizationSlug: { label: "Organization Code", type: "text" },
      },
      async authorize(rawCredentials) {
        const parsed = loginSchema.safeParse(rawCredentials);
        if (!parsed.success) {
          return null;
        }

        await connectDB();

        const requestedSlug = parsed.data.organizationSlug?.trim().toLowerCase();
        let matchedUser: IUser | null = null;
        let matchedOrg: IOrganization | null = null;

        if (requestedSlug) {
          matchedOrg = await Organization.findOne({
            slug: requestedSlug,
            status: ORG_STATUSES.ACTIVE,
          }).lean();

          if (!matchedOrg) {
            return null;
          }

          matchedUser = await User.findOne({
            organizationId: matchedOrg._id,
            email: parsed.data.email,
          })
            .select("+passwordHash")
            .lean();
        } else {
          // If no organization code was supplied, resolve uniquely (preferring SUPER_ADMIN or cookie slug)
          const candidates = await User.find({
            email: parsed.data.email,
            status: USER_STATUS.ACTIVE,
          })
            .select("+passwordHash")
            .lean();

          if (candidates.length === 0) {
            return null;
          }

          let cookieSlug: string | undefined;
          try {
            const cookieStore = await cookies();
            cookieSlug = cookieStore.get(ORG_SLUG_COOKIE)?.value?.trim().toLowerCase();
          } catch {
            cookieSlug = undefined;
          }

          const superAdmin = candidates.find((u) => u.role === ROLES.SUPER_ADMIN);
          if (superAdmin && !cookieSlug) {
            matchedUser = superAdmin;
            matchedOrg = await Organization.findOne({ status: ORG_STATUSES.ACTIVE })
              .sort({ createdAt: 1 })
              .lean();
          } else {
            const orgIds = candidates
              .map((c) => c.organizationId)
              .filter((id): id is NonNullable<typeof id> => Boolean(id));
            const orgs = await Organization.find({
              _id: { $in: orgIds },
              status: ORG_STATUSES.ACTIVE,
            }).lean();
            const orgMap = new Map(orgs.map((o) => [o._id.toString(), o]));

            const activeCandidates = candidates.filter(
              (c) => c.organizationId && orgMap.has(c.organizationId.toString())
            );

            if (cookieSlug) {
              const cookieOrg = orgs.find((o) => o.slug === cookieSlug);
              if (cookieOrg) {
                const byCookie = activeCandidates.find(
                  (c) => c.organizationId?.toString() === cookieOrg._id.toString()
                );
                if (byCookie) {
                  matchedUser = byCookie;
                  matchedOrg = cookieOrg;
                }
              }
            }

            if (!matchedUser && activeCandidates.length === 1) {
              matchedUser = activeCandidates[0];
              matchedOrg = matchedUser.organizationId
                ? orgMap.get(matchedUser.organizationId.toString()) || null
                : null;
            } else if (!matchedUser && superAdmin) {
              matchedUser = superAdmin;
              matchedOrg = cookieSlug
                ? await Organization.findOne({
                    slug: cookieSlug,
                    status: ORG_STATUSES.ACTIVE,
                  }).lean()
                : await Organization.findOne({ status: ORG_STATUSES.ACTIVE })
                    .sort({ createdAt: 1 })
                    .lean();
            }
          }
        }

        if (!matchedUser || matchedUser.status !== USER_STATUS.ACTIVE) {
          return null;
        }

        if (
          matchedUser.role !== ROLES.SUPER_ADMIN &&
          (!matchedOrg || matchedOrg.status !== ORG_STATUSES.ACTIVE)
        ) {
          return null;
        }

        const passwordMatches = await bcrypt.compare(
          parsed.data.password,
          matchedUser.passwordHash
        );
        if (!passwordMatches) {
          return null;
        }

        return {
          id: matchedUser._id.toString(),
          name: matchedUser.name,
          email: matchedUser.email,
          role: matchedUser.role,
          status: matchedUser.status,
          image: matchedUser.avatar || null,
          enrollmentNumber: matchedUser.enrollmentNumber,
          organizationId: matchedOrg?._id.toString() || "",
          organizationSlug: matchedOrg?.slug || "",
          organizationName: matchedOrg?.name || "Platform",
          organizationPlan: matchedOrg?.plan,
          organizationLogo: matchedOrg?.logo || null,
          organizationPrimaryColor: matchedOrg?.primaryColor || "#2563eb",
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.status = user.status;
        token.enrollmentNumber = user.enrollmentNumber;
        token.organizationId = user.organizationId;
        token.organizationSlug = user.organizationSlug;
        token.organizationName = user.organizationName;
        token.organizationPlan = user.organizationPlan;
        token.organizationLogo = user.organizationLogo;
        token.organizationPrimaryColor = user.organizationPrimaryColor;
      }
      if (trigger === "update" && session) {
        if (typeof session.name === "string") {
          token.name = session.name;
        }
        if (typeof session.image === "string" || session.image === null) {
          token.picture = session.image;
        }
        if (typeof session.organizationId === "string") {
          token.organizationId = session.organizationId;
        }
        if (typeof session.organizationSlug === "string") {
          token.organizationSlug = session.organizationSlug;
        }
        if (typeof session.organizationName === "string") {
          token.organizationName = session.organizationName;
        }
        if (typeof session.organizationPlan === "string") {
          token.organizationPlan = session.organizationPlan;
        }
        if (
          typeof session.organizationLogo === "string" ||
          session.organizationLogo === null
        ) {
          token.organizationLogo = session.organizationLogo;
        }
        if (typeof session.organizationPrimaryColor === "string") {
          token.organizationPrimaryColor = session.organizationPrimaryColor;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id as string) || "";
        session.user.role = token.role as UserRole;
        session.user.status = token.status as UserStatus;
        session.user.enrollmentNumber = token.enrollmentNumber as
          | string
          | undefined;
        session.user.organizationId = (token.organizationId as string) || "";
        session.user.organizationSlug = (token.organizationSlug as string) || "";
        session.user.organizationName =
          (token.organizationName as string) || "Platform";
        session.user.organizationPlan = token.organizationPlan as
          | OrgPlan
          | undefined;
        session.user.organizationLogo =
          (token.organizationLogo as string | null | undefined) ?? null;
        session.user.organizationPrimaryColor =
          (token.organizationPrimaryColor as string | undefined) || "#2563eb";
      }
      return session;
    },
  },
});
