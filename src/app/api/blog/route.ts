import { connectDB } from "@/lib/db/connect";
import { BlogPost, BLOG_POST_STATUSES } from "@/models/BlogPost";
import { getActiveSessionUser, requireRole } from "@/lib/auth/rbac";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { STAFF_ROLES } from "@/constants/roles";
import { blogPostSchema } from "@/lib/validations/blog";
import { created, fail, handleApiError, ok } from "@/lib/utils/api-response";
import { escapeRegex, sanitizeRichHtml } from "@/lib/utils/sanitize";
import { slugify } from "@/lib/utils/slug";

export async function GET(request: Request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim() || "";
    const category = searchParams.get("category")?.trim() || "";
    const includeDrafts = searchParams.get("all") === "true";

    const sessionUser = await getActiveSessionUser().catch(() => null);
    const isStaff =
      Boolean(sessionUser) && STAFF_ROLES.includes(sessionUser!.role);

    let organizationId = sessionUser?.organizationId || "";
    if (!organizationId || !includeDrafts) {
      const org = await resolvePublicOrganization({
        orgSlug: searchParams.get("org") || undefined,
        request,
      });
      if (org) {
        organizationId = org.id;
      }
    }

    if (!organizationId) {
      return ok([], "No active organization");
    }

    const filter: Record<string, unknown> = { organizationId };
    if (!isStaff || !includeDrafts) {
      filter.status = BLOG_POST_STATUSES.PUBLISHED;
    }
    if (category && category !== "ALL") {
      filter.category = category;
    }
    if (search) {
      const rx = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ title: rx }, { excerpt: rx }, { tags: rx }];
    }

    const posts = await BlogPost.find(filter)
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(40)
      .lean();

    return ok(
      posts.map((p) => ({
        ...p,
        _id: p._id.toString(),
        organizationId: p.organizationId.toString(),
        createdBy: p.createdBy.toString(),
      })),
      "Articles fetched successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const body = await request.json();
    const parsed = blogPostSchema.parse(body);

    await connectDB();

    const baseSlug = slugify(parsed.slug || parsed.title) || "article";
    let candidateSlug = baseSlug.slice(0, 96);
    let suffix = 1;
    while (
      await BlogPost.exists({
        organizationId: user.organizationId,
        slug: candidateSlug,
      })
    ) {
      candidateSlug = `${baseSlug.slice(0, 88)}-${suffix}`;
      suffix += 1;
    }

    const status = parsed.status || BLOG_POST_STATUSES.DRAFT;
    const post = await BlogPost.create({
      organizationId: user.organizationId,
      title: parsed.title,
      slug: candidateSlug,
      excerpt: parsed.excerpt,
      contentHtml: sanitizeRichHtml(parsed.contentHtml),
      ...(parsed.coverImage?.trim()
        ? { coverImage: parsed.coverImage.trim() }
        : {}),
      category: parsed.category?.trim() || "Announcements",
      tags: (parsed.tags || []).map((t) => t.trim()).filter(Boolean),
      authorName: user.name,
      status,
      publishedAt:
        status === BLOG_POST_STATUSES.PUBLISHED ? new Date() : undefined,
      createdBy: user.id,
    });

    if (!post) {
      return fail("Could not create article", 500);
    }

    return created(
      {
        ...post.toObject(),
        _id: post._id.toString(),
        organizationId: post.organizationId.toString(),
        createdBy: post.createdBy.toString(),
      },
      "Article created successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}
