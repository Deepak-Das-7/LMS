import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Calendar, Newspaper, Tag } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/common/empty-state";
import { PublicBreadcrumbs } from "@/components/public/public-breadcrumbs";
import { getSiteBaseUrl } from "@/config/site";
import { connectDB } from "@/lib/db/connect";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { BlogPost, BLOG_POST_STATUSES } from "@/models/BlogPost";
import { escapeRegex } from "@/lib/utils/sanitize";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Articles, Exam News & Guides",
  description:
    "Study strategies, CBSE/NCERT syllabus updates, exam preparation guides, and public institution news on EduPulse LMS.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: "Articles, Exam News & Guides | EduPulse LMS",
    description:
      "Read study guides, exam preparation timelines, and public academic announcements.",
  },
};

export default async function PublicBlogPage(props: {
  searchParams?: Promise<{ q?: string; category?: string; org?: string }>;
}) {
  const searchParams = (await props.searchParams) ?? {};
  const q = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  const category =
    typeof searchParams.category === "string" ? searchParams.category.trim() : "";

  const baseUrl = getSiteBaseUrl();
  let orgName = "";
  let orgSlug = "";
  let categories: string[] = [];
  let posts: Array<{
    _id: string;
    title: string;
    slug: string;
    excerpt: string;
    coverImage?: string;
    category: string;
    tags: string[];
    authorName: string;
    publishedAt: string;
  }> = [];

  try {
    await connectDB();
    const org = await resolvePublicOrganization({
      orgSlug: typeof searchParams.org === "string" ? searchParams.org : undefined,
    });
    if (org) {
      orgName = org.name;
      orgSlug = org.slug;

      const baseFilter: Record<string, unknown> = {
        organizationId: org.id,
        status: BLOG_POST_STATUSES.PUBLISHED,
      };
      const allCats = await BlogPost.distinct("category", baseFilter);
      categories = allCats.filter((c): c is string => typeof c === "string" && Boolean(c));

      const queryFilter: Record<string, unknown> = { ...baseFilter };
      if (category && category !== "ALL") {
        queryFilter.category = category;
      }
      if (q) {
        const rx = new RegExp(escapeRegex(q), "i");
        queryFilter.$or = [{ title: rx }, { excerpt: rx }, { tags: rx }];
      }

      const docs = await BlogPost.find(queryFilter)
        .sort({ publishedAt: -1, createdAt: -1 })
        .select("title slug excerpt coverImage category tags authorName publishedAt createdAt")
        .limit(30)
        .lean();

      posts = docs.map((d) => ({
        _id: d._id.toString(),
        title: d.title,
        slug: d.slug,
        excerpt: d.excerpt,
        coverImage: d.coverImage,
        category: d.category || "Announcements",
        tags: d.tags || [],
        authorName: d.authorName,
        publishedAt: new Date(d.publishedAt || d.createdAt).toISOString(),
      }));
    }
  } catch {
    posts = [];
  }

  return (
    <div className="mx-auto max-w-6xl px-3 py-5 md:px-6 md:py-12 lg:px-8 space-y-5 md:space-y-8">
      <div className="space-y-2 md:space-y-3">
        <PublicBreadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Blog" }]}
          currentPath="/blog"
          baseUrl={baseUrl}
        />
        {orgName ? (
          <Badge variant="outline" className="gap-1">
            <Building2 className="h-3 w-3 text-primary" />
            {orgName}
          </Badge>
        ) : null}
        <h1 className="text-xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
          <Newspaper className="h-5 w-5 md:h-7 md:w-7 text-primary shrink-0" />
          Articles, Study Guides &amp; News
        </h1>
        <p className="text-xs md:text-base text-muted-foreground max-w-2xl">
          Exam preparation strategies, syllabus breakdowns, and academic updates{orgName ? ` from ${orgName}` : ""}.
        </p>
      </div>

      {categories.length > 0 ? (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <Link
            href={orgSlug ? `/blog?org=${encodeURIComponent(orgSlug)}` : "/blog"}
            className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium shrink-0 min-h-[38px] transition-colors ${
              !category || category === "ALL"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            All Topics
          </Link>
          {categories.map((cat) => {
            const params = new URLSearchParams();
            if (orgSlug) params.set("org", orgSlug);
            params.set("category", cat);
            const active = category === cat;
            return (
              <Link
                key={cat}
                href={`/blog?${params.toString()}`}
                className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium shrink-0 min-h-[38px] transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </Link>
            );
          })}
        </div>
      ) : null}

      {posts.length === 0 ? (
        <EmptyState
          icon={Newspaper}
          title="No published articles yet"
          description="Teachers and institute admins can publish study guides, syllabus circulars, and exam tips from Teacher Portal -> Articles & News."
          action={
            <Button asChild>
              <Link href="/courses">Explore Courses</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-3 md:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => {
            const href = `/blog/${encodeURIComponent(post.slug)}${
              orgSlug ? `?org=${encodeURIComponent(orgSlug)}` : ""
            }`;
            return (
              <Link
                key={post._id}
                href={href}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
              >
                <Card className="h-full overflow-hidden transition-all hover:border-primary/40 hover:shadow-md flex flex-col justify-between">
                  <div>
                    {post.coverImage ? (
                      <div className="h-36 md:h-44 w-full overflow-hidden border-b border-border bg-muted">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : null}
                    <CardContent className="p-3.5 md:p-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="secondary" className="gap-1 text-[10px]">
                          <Tag className="h-2.5 w-2.5 text-primary" />
                          {post.category}
                        </Badge>
                        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {format(new Date(post.publishedAt), "MMM d, yyyy")}
                        </span>
                      </div>
                      <h2 className="text-sm md:text-lg font-bold text-foreground line-clamp-2 group-hover:text-primary">
                        {post.title}
                      </h2>
                      <p className="text-xs md:text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </CardContent>
                  </div>
                  <div className="px-3.5 pb-3 md:px-5 md:pb-4 text-[11px] text-muted-foreground flex items-center justify-between border-t border-border/50 pt-2.5">
                    <span className="truncate">By {post.authorName}</span>
                    <span className="font-semibold text-primary shrink-0">
                      Read Article →
                    </span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
