import { connectDB } from "@/lib/db/connect";
import { BlogPost, BLOG_POST_STATUSES } from "@/models/BlogPost";
import { assertSameOrg, requireRole } from "@/lib/auth/rbac";
import { STAFF_ROLES } from "@/constants/roles";
import { blogPostSchema } from "@/lib/validations/blog";
import { fail, handleApiError, ok } from "@/lib/utils/api-response";
import { isValidObjectId, sanitizeRichHtml } from "@/lib/utils/sanitize";
import { slugify } from "@/lib/utils/slug";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid article ID", 400);
    }

    const body = await request.json();
    const parsed = blogPostSchema.partial().parse(body);

    await connectDB();
    const existing = await BlogPost.findById(id);
    if (!existing) {
      return fail("Article not found", 404);
    }
    assertSameOrg(existing.organizationId, user.organizationId);

    if (parsed.title !== undefined) existing.title = parsed.title;
    if (parsed.excerpt !== undefined) existing.excerpt = parsed.excerpt;
    if (parsed.contentHtml !== undefined) {
      existing.contentHtml = sanitizeRichHtml(parsed.contentHtml);
    }
    if (parsed.coverImage !== undefined) {
      existing.coverImage = parsed.coverImage.trim() || undefined;
    }
    if (parsed.category !== undefined) {
      existing.category = parsed.category.trim() || "Announcements";
    }
    if (parsed.tags !== undefined) {
      existing.tags = parsed.tags.map((t) => t.trim()).filter(Boolean);
    }
    if (parsed.slug?.trim()) {
      const nextSlug = slugify(parsed.slug);
      if (nextSlug && nextSlug !== existing.slug) {
        const collision = await BlogPost.findOne({
          organizationId: user.organizationId,
          slug: nextSlug,
          _id: { $ne: existing._id },
        })
          .select("_id")
          .lean();
        if (collision) {
          return fail("An article with this slug already exists", 409);
        }
        existing.slug = nextSlug;
      }
    }
    if (parsed.status !== undefined) {
      existing.status = parsed.status;
      if (
        parsed.status === BLOG_POST_STATUSES.PUBLISHED &&
        !existing.publishedAt
      ) {
        existing.publishedAt = new Date();
      }
    }

    await existing.save();

    return ok(
      {
        ...existing.toObject(),
        _id: existing._id.toString(),
        organizationId: existing.organizationId.toString(),
        createdBy: existing.createdBy.toString(),
      },
      "Article updated successfully"
    );
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const user = await requireRole(STAFF_ROLES);
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return fail("Invalid article ID", 400);
    }

    await connectDB();
    const existing = await BlogPost.findById(id);
    if (!existing) {
      return fail("Article not found", 404);
    }
    assertSameOrg(existing.organizationId, user.organizationId);

    await BlogPost.findByIdAndDelete(id);
    return ok({ deleted: true }, "Article deleted successfully");
  } catch (error) {
    return handleApiError(error);
  }
}
