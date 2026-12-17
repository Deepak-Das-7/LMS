import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Newspaper, Tag, User } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PublicBreadcrumbs } from "@/components/public/public-breadcrumbs";
import { SocialShareBar } from "@/components/public/social-share-bar";
import { JsonLd } from "@/components/public/json-ld";
import { getSiteBaseUrl, siteConfig } from "@/config/site";
import { connectDB } from "@/lib/db/connect";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { BlogPost, BLOG_POST_STATUSES } from "@/models/BlogPost";
import { sanitizeRichHtml } from "@/lib/utils/sanitize";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ org?: string }>;
}): Promise<Metadata> {
  const [{ slug }, searchParams] = await Promise.all([
    props.params,
    props.searchParams ?? Promise.resolve<{ org?: string }>({}),
  ]);

  try {
    await connectDB();
    const org = await resolvePublicOrganization({
      orgSlug: typeof searchParams.org === "string" ? searchParams.org : undefined,
    });
    if (!org) {
      return { title: "Article Not Found" };
    }
    const post = await BlogPost.findOne({
      organizationId: org.id,
      slug,
      status: BLOG_POST_STATUSES.PUBLISHED,
    })
      .select("title excerpt coverImage")
      .lean();

    if (!post) {
      return { title: "Article Not Found" };
    }

    const canonical = `/blog/${encodeURIComponent(slug)}`;
    return {
      title: post.title,
      description: post.excerpt,
      alternates: { canonical },
      openGraph: {
        type: "article",
        url: canonical,
        title: post.title,
        description: post.excerpt,
        siteName: org.name,
        ...(post.coverImage
          ? { images: [{ url: post.coverImage, alt: post.title }] }
          : {}),
      },
    };
  } catch {
    return { title: "Article" };
  }
}

export default async function PublicBlogPostPage(props: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ org?: string }>;
}) {
  const [{ slug }, searchParams] = await Promise.all([
    props.params,
    props.searchParams ?? Promise.resolve<{ org?: string }>({}),
  ]);

  await connectDB();
  const org = await resolvePublicOrganization({
    orgSlug: typeof searchParams.org === "string" ? searchParams.org : undefined,
  });
  if (!org) {
    notFound();
  }

  const post = await BlogPost.findOne({
    organizationId: org.id,
    slug,
    status: BLOG_POST_STATUSES.PUBLISHED,
  }).lean();

  if (!post) {
    notFound();
  }

  const baseUrl = getSiteBaseUrl();
  const canonicalPath = `/blog/${encodeURIComponent(post.slug)}`;
  const shareUrl = `${baseUrl}${canonicalPath}?org=${encodeURIComponent(org.slug)}`;
  const publishedDate = new Date(post.publishedAt || post.createdAt);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: publishedDate.toISOString(),
    dateModified: new Date(post.updatedAt).toISOString(),
    author: {
      "@type": "Person",
      name: post.authorName,
    },
    publisher: {
      "@type": "EducationalOrganization",
      name: org.name || siteConfig.name,
    },
    ...(post.coverImage ? { image: post.coverImage } : {}),
  };

  return (
    <div className="mx-auto max-w-4xl px-3 py-5 md:px-6 md:py-12 lg:px-8 space-y-5 md:space-y-8">
      <JsonLd data={articleSchema} />
      <PublicBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          {
            label: "Blog",
            href: `/blog?org=${encodeURIComponent(org.slug)}`,
          },
          { label: post.title, href: canonicalPath },
        ]}
        currentPath={canonicalPath}
        baseUrl={baseUrl}
      />

      <article className="space-y-4 md:space-y-6">
        <div className="space-y-2 md:space-y-3 border-b border-border pb-4 md:pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="gap-1">
              <Tag className="h-3 w-3 text-primary" />
              {post.category}
            </Badge>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              {format(publishedDate, "MMMM d, yyyy")}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <User className="h-3.5 w-3.5" />
              {post.authorName}
            </span>
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight leading-tight">
            <Newspaper className="mr-2 inline-block h-5 w-5 align-[-0.12em] text-violet-500" aria-hidden="true" />
            {post.title}
          </h1>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            {post.excerpt}
          </p>

          <SocialShareBar
            url={shareUrl}
            title={post.title}
            variant="full"
            label="Share Article"
            showCopy
          />
        </div>

        {post.coverImage ? (
          <div className="overflow-hidden rounded-2xl border border-border bg-muted max-h-96">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>
        ) : null}

        <Card>
          <CardContent className="p-4 md:p-8">
            <div
              className="lms-note-prose text-sm md:text-base"
              dangerouslySetInnerHTML={{
                __html: sanitizeRichHtml(post.contentHtml),
              }}
            />
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <Button variant="outline" asChild>
            <Link href={`/blog?org=${encodeURIComponent(org.slug)}`}>
              <ArrowLeft className="h-4 w-4" />
              All Articles
            </Link>
          </Button>
          <Button asChild>
            <Link href={`/courses?org=${encodeURIComponent(org.slug)}`}>
              Explore {org.name} Courses
            </Link>
          </Button>
        </div>
      </article>
    </div>
  );
}
