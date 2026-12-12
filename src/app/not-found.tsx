import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/layout/PageTitle";
import { DecorativeArabic } from "@/components/layout/DecorativeArabic";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  fallbackTitle: "Page not found",
  fallbackDescription: `The page you requested could not be found on ${SITE_NAME}.`,
  path: "/404",
});

export default function NotFound() {
  return (
    <div className="relative flex min-h-[60vh] flex-col overflow-hidden">
      <DecorativeArabic variant="full" opacity={0.04} />
      <div className="container relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-16 md:py-24">
        <PageTitle title="404" subtitle="This page could not be found." />
        <Link
          href="/"
          className="mt-10 text-base font-medium text-primary underline underline-offset-4 hover:text-gold-light md:mt-12"
        >
          Return to {SITE_NAME}
        </Link>
      </div>
    </div>
  );
}
