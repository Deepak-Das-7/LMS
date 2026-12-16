import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { siteConfig } from "@/config/site";
import { NewsletterForm } from "@/components/public/newsletter-form";
import { CookiePrefsButton } from "@/components/public/cookie-prefs-button";

export function PublicFooter({ orgSlug }: { orgSlug?: string }) {
  const blogHref = orgSlug ? `/blog?org=${encodeURIComponent(orgSlug)}` : "/blog";
  const updatesHref = orgSlug
    ? `/updates?org=${encodeURIComponent(orgSlug)}`
    : "/updates";

  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-3 py-6 md:px-6 md:py-10 lg:px-8 space-y-6">
        <div className="grid grid-cols-2 gap-4 md:gap-8 md:grid-cols-5">
          <div className="col-span-2 space-y-2.5 md:space-y-3">
            <div className="flex items-center gap-2 font-bold text-sm md:text-base">
              <span className="flex h-7 w-7 md:h-8 md:w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <GraduationCap className="h-4 w-4" />
              </span>
              <span>{siteConfig.name}</span>
            </div>
            <p className="text-xs md:text-sm line-clamp-2 md:line-clamp-none text-muted-foreground max-w-sm">
              {siteConfig.description}
            </p>
            <div className="pt-1 space-y-1.5 max-w-md">
              <p className="text-xs font-semibold text-foreground">
                Batch Announcements &amp; Mock Test Alerts
              </p>
              <NewsletterForm orgSlug={orgSlug} sourcePage="public-footer" />
            </div>
          </div>

          <div>
            <h4 className="mb-1.5 md:mb-3 text-xs md:text-sm font-semibold">Platform</h4>
            <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-muted-foreground">
              <li>
                <Link href="/courses" className="hover:text-foreground">
                  Browse Classes &amp; Courses
                </Link>
              </li>
              <li>
                <Link href={blogHref} className="hover:text-foreground">
                  Articles &amp; Exam News
                </Link>
              </li>
              <li>
                <Link href={updatesHref} className="hover:text-foreground">
                  Syllabus Updates
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground">
                  About LMS
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-1.5 md:mb-3 text-xs md:text-sm font-semibold">Portals</h4>
            <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-muted-foreground">
              <li>
                <Link href="/login" className="hover:text-foreground">
                  Student &amp; Teacher Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-foreground">
                  Student Registration
                </Link>
              </li>
              <li>
                <Link href="/forgot-password" className="hover:text-foreground">
                  Reset Password
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-1.5 md:mb-3 text-xs md:text-sm font-semibold">Legal &amp; Trust</h4>
            <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-muted-foreground">
              <li>
                <Link href="/privacy" className="hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-foreground">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="hover:text-foreground">
                  Accessibility Statement
                </Link>
              </li>
              <li>
                <CookiePrefsButton />
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-3 md:pt-6 text-center text-[11px] md:text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. Built for structured digital learning.
        </div>
      </div>
    </footer>
  );
}
