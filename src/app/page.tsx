import type { Metadata } from "next";
import { getScholarshipPage, getSiteSettings } from "@/lib/sanityQueries";
import { buildPageMetadata, scholarshipStructuredData } from "@/lib/seo";
import { buildFallbackImageUrls } from "@/lib/images";
import { SITE_NAME } from "@/lib/site";
import { ScholarshipPage } from "@/components/pages/ScholarshipPage";

export const dynamic = "force-static";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getScholarshipPage();

  return buildPageMetadata({
    seo: page?.seo,
    fallbackTitle: SITE_NAME,
    path: "/",
  });
}

export default async function HomePage() {
  const [page, siteSettings] = await Promise.all([getScholarshipPage(), getSiteSettings()]);
  const fallbackImageUrls = buildFallbackImageUrls(siteSettings?.sectionFallbackImages);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(scholarshipStructuredData()) }}
      />
      <ScholarshipPage page={page} fallbackImageUrls={fallbackImageUrls} />
    </>
  );
}
