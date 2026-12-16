import { BlogManager } from "@/components/teacher/blog-manager";
import { STAFF_ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { connectDB } from "@/lib/db/connect";
import { BlogPost } from "@/models/BlogPost";

export const metadata = {
  title: "Articles & News",
};

export default async function TeacherBlogPage() {
  const user = await requirePageRole(STAFF_ROLES);
  await connectDB();

  const docs = await BlogPost.find({ organizationId: user.organizationId })
    .sort({ createdAt: -1 })
    .limit(40)
    .lean();

  const initialPosts = docs.map((d) => ({
    _id: d._id.toString(),
    title: d.title,
    slug: d.slug,
    excerpt: d.excerpt,
    contentHtml: d.contentHtml,
    coverImage: d.coverImage,
    category: d.category,
    tags: d.tags || [],
    authorName: d.authorName,
    status: d.status,
    publishedAt: d.publishedAt ? new Date(d.publishedAt).toISOString() : undefined,
    createdAt: new Date(d.createdAt).toISOString(),
  }));

  return (
    <BlogManager
      initialPosts={initialPosts}
      orgSlug={user.organizationSlug}
    />
  );
}
