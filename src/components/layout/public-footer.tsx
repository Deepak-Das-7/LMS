"use client";

import Link from "next/link";
import {
  BellRing,
  BookOpen,
  Compass,
  Eye,
  FileCheck2,
  GraduationCap,
  Info,
  KeyRound,
  Layers,
  Lock,
  LogIn,
  Mail,
  Newspaper,
  Phone,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatTelHref } from "@/lib/utils/contact-links";
import { useUiLocale } from "@/components/common/locale-provider";
import { NewsletterForm } from "@/components/public/newsletter-form";
import { CookiePrefsButton } from "@/components/public/cookie-prefs-button";

export function PublicFooter({
  orgSlug,
  contactEmail,
  contactPhone,
}: {
  orgSlug?: string;
  contactEmail?: string | null;
  contactPhone?: string | null;
}) {
  const { tp } = useUiLocale();
  const resolvedEmail = contactEmail?.trim() || siteConfig.contactEmail;
  const resolvedPhone = contactPhone?.trim() || siteConfig.contactPhone;
  const phoneHref = formatTelHref(resolvedPhone);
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
              {tp("footerDesc")}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
              {phoneHref ? (
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>{resolvedPhone}</span>
                </a>
              ) : null}
              <a
                href={`mailto:${resolvedEmail}`}
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors break-all"
              >
                <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{resolvedEmail}</span>
              </a>
            </div>
            <div className="pt-1 space-y-1.5 max-w-md">
              <p className="text-xs font-semibold text-foreground inline-flex items-center gap-1.5">
                <BellRing className="h-3.5 w-3.5 text-amber-500 shrink-0" aria-hidden="true" />
                {tp("footerAlertsHeading")}
              </p>
              <NewsletterForm orgSlug={orgSlug} sourcePage="public-footer" />
            </div>
          </div>

          <div>
            <h4 className="mb-1.5 md:mb-3 text-xs md:text-sm font-semibold inline-flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5 text-sky-500 shrink-0" aria-hidden="true" />
              {tp("footerPlatform")}
            </h4>
            <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-muted-foreground">
              <li>
                <Link href="/courses" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <BookOpen className="h-3.5 w-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
                  {tp("footerBrowseCourses")}
                </Link>
              </li>
              <li>
                <Link href={blogHref} className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <Newspaper className="h-3.5 w-3.5 text-violet-500 shrink-0" aria-hidden="true" />
                  {tp("footerArticlesNews")}
                </Link>
              </li>
              <li>
                <Link href={updatesHref} className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" aria-hidden="true" />
                  {tp("footerSyllabusUpdates")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <Info className="h-3.5 w-3.5 text-sky-500 shrink-0" aria-hidden="true" />
                  {tp("footerAboutLms")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <Mail className="h-3.5 w-3.5 text-rose-500 shrink-0" aria-hidden="true" />
                  {tp("footerContactSupport")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-1.5 md:mb-3 text-xs md:text-sm font-semibold inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-violet-500 shrink-0" aria-hidden="true" />
              {tp("footerPortals")}
            </h4>
            <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-muted-foreground">
              <li>
                <Link href="/login" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <LogIn className="h-3.5 w-3.5 text-blue-500 shrink-0" aria-hidden="true" />
                  {tp("footerPortalLogin")}
                </Link>
              </li>
              <li>
                <Link href="/register" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <UserPlus className="h-3.5 w-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
                  {tp("footerStudentReg")}
                </Link>
              </li>
              <li>
                <Link href="/forgot-password" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <KeyRound className="h-3.5 w-3.5 text-amber-500 shrink-0" aria-hidden="true" />
                  {tp("footerResetPw")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-1.5 md:mb-3 text-xs md:text-sm font-semibold inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
              {tp("footerLegalTrust")}
            </h4>
            <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-muted-foreground">
              <li>
                <Link href="/privacy" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <Lock className="h-3.5 w-3.5 text-emerald-500 shrink-0" aria-hidden="true" />
                  {tp("footerPrivacy")}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <FileCheck2 className="h-3.5 w-3.5 text-blue-500 shrink-0" aria-hidden="true" />
                  {tp("footerTerms")}
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <Eye className="h-3.5 w-3.5 text-violet-500 shrink-0" aria-hidden="true" />
                  {tp("footerAccessibility")}
                </Link>
              </li>
              <li>
                <CookiePrefsButton />
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-3 md:pt-6 text-center text-[11px] md:text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. {tp("footerCopyright")}
        </div>
      </div>
    </footer>
  );
}
