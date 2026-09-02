import type { Metadata } from "next";
import { getSiteUrl, SITE_NAME } from "@/lib/site";
import type { SeoData } from "@/lib/sanityQueries";

const DEFAULT_DESCRIPTION =
  "Financial assistance for Qur'anic education through the Zayd ibn Thābit Scholarship at Milton Qur'an Institute.";

export function buildPageMetadata({
  seo,
  fallbackTitle,
  fallbackDescription = DEFAULT_DESCRIPTION,
  path = "/",
}: {
  seo?: SeoData | null;
  fallbackTitle: string;
  fallbackDescription?: string;
  path?: string;
}): Metadata {
  const siteUrl = getSiteUrl();
  const title = seo?.seoTitle?.trim() || fallbackTitle;
  const description = seo?.metaDescription?.trim() || fallbackDescription;
  const canonical = `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: "/banner.png",
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/banner.png"],
    },
  };
}

export function buildRootMetadata(): Metadata {
  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: `Zayd ibn Thābit Scholarship | ${SITE_NAME}`,
      template: `%s | ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    applicationName: SITE_NAME,
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: "/favicon.ico",
    },
    themeColor: "#071a34",
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      images: [
        {
          url: "/banner.png",
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/banner.png"],
    },
  };
}

export function scholarshipStructuredData() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: siteUrl,
        description: DEFAULT_DESCRIPTION,
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        name: `Zayd ibn Thābit Scholarship | ${SITE_NAME}`,
        url: siteUrl,
        isPartOf: {
          "@type": "WebSite",
          name: SITE_NAME,
          url: siteUrl,
        },
        about: {
          "@type": "EducationalOccupationalProgram",
          name: "Zayd ibn Thābit Scholarship",
          provider: {
            "@type": "Organization",
            name: "Milton Qur'an Institute",
          },
        },
      },
    ],
  };
}
