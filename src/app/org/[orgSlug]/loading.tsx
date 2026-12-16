import { PublicNavbar } from "@/components/layout/public-navbar";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicCatalogSkeleton } from "@/components/common/page-skeletons";

export default function OrgPortalLoading() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1">
        <PublicCatalogSkeleton />
      </main>
      <PublicFooter />
    </div>
  );
}
