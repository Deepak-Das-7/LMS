import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { JsonLd } from "@/components/public/json-ld";
import { getSiteBaseUrl } from "@/config/site";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PublicBreadcrumbsProps {
  items: BreadcrumbItem[];
  currentPath: string;
  baseUrl?: string;
}

function toAbsoluteUrl(baseUrl: string, pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalizedBase = baseUrl.replace(/\/+$/, "");
  const normalizedPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${normalizedBase}${normalizedPath}`;
}

export function PublicBreadcrumbs({
  items,
  currentPath,
  baseUrl,
}: PublicBreadcrumbsProps) {
  if (items.length === 0) return null;

  const resolvedBaseUrl = baseUrl || getSiteBaseUrl();

  const schemaItems = items.map((item, idx) => {
    const isLast = idx === items.length - 1;
    const itemUrl = item.href
      ? toAbsoluteUrl(resolvedBaseUrl, item.href)
      : isLast
        ? toAbsoluteUrl(resolvedBaseUrl, currentPath)
        : undefined;

    return {
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      ...(itemUrl ? { item: itemUrl } : {}),
    };
  });

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: schemaItems,
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <nav aria-label="Breadcrumb" className="w-full overflow-x-auto">
        <ol className="flex flex-wrap items-center gap-1 text-xs md:text-sm text-muted-foreground">
          {items.map((item, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === items.length - 1;

            return (
              <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1 min-w-0">
                {idx > 0 ? (
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70"
                    aria-hidden="true"
                  />
                ) : null}

                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 -ml-1 max-md:min-h-[44px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {isFirst ? (
                      <Home className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                    ) : null}
                    <span className="truncate">{item.label}</span>
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={
                      isLast
                        ? "inline-flex items-center gap-1.5 px-1 py-1 font-semibold text-foreground truncate max-w-[220px] sm:max-w-xs md:max-w-md"
                        : "inline-flex items-center gap-1.5 px-1 py-1 font-medium text-muted-foreground truncate"
                    }
                  >
                    {isFirst ? (
                      <Home className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                    ) : null}
                    <span className="truncate">{item.label}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
