import { sanityClient } from "./sanity";
import type { SanityImageSource } from "./images";

const imageProjection = `{ _type, asset->{ _id, url }, hotspot, crop }`;

// --- Types ---
export interface NavLink {
  label: string;
  to: string;
  displayAsButton?: boolean;
  openInNewTab?: boolean;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface SiteSettings {
  navLinks?: NavLink[];
  footerTagline?: string;
  footerQuickLinks?: NavLink[];
  footerAddress?: string;
  footerPhone?: string;
  footerEmail?: string;
  socialLinks?: SocialLink[];
  footerCopyright?: string;
  sectionFallbackImages?: SanityImageSource[];
}

export interface FormPageRef {
  slug?: string;
}

export interface CtaButton {
  label: string;
  variant?: "primary" | "accent";
  formPage?: FormPageRef | null;
}

export interface Hadith {
  arabic?: string;
  english?: string;
  reference?: string;
}

export interface ScholarshipStep {
  title?: string;
  description?: string;
}

export interface ScholarshipPage {
  heroEyebrow?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroCtaButtons?: CtaButton[];
  scholarshipOverviewTitle?: string;
  scholarshipOverviewBody?: string;
  scholarshipOverviewImage?: SanityImageSource;
  howItWorksTitle?: string;
  howItWorksSteps?: ScholarshipStep[];
  howItWorksImage?: SanityImageSource;
  meritNeedTitle?: string;
  meritNeedIntro?: string;
  meritNeedBullets?: string[];
  meritNeedImage?: SanityImageSource;
  meritNeedCta?: CtaButton | null;
  quoteEyebrow?: string;
  quote?: Hadith;
  closingCtaTitle?: string;
  closingCtaSubtitle?: string;
  closingCtaImage?: SanityImageSource;
  closingApplyCta?: CtaButton | null;
  closingDonateCta?: CtaButton | null;
  additionalContent?: unknown[];
  seo?: SeoData;
}

export interface FormPageDoc {
  _id: string;
  title: string;
  slug: string;
  intro?: unknown[];
  embedFormUrl?: string;
  embedMinWidth?: number;
  seo?: SeoData;
}

export interface ThankYouPageDoc {
  title?: string;
  subtitle?: string;
  body?: unknown[];
  primaryCtaLabel?: string;
  primaryCtaPath?: string;
  seo?: SeoData;
}

export interface SeoData {
  seoTitle?: string | null;
  metaDescription?: string | null;
}

// --- GROQ Queries ---
const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  navLinks[]{ label, to, displayAsButton, openInNewTab },
  footerTagline,
  footerQuickLinks[]{ label, to, displayAsButton, openInNewTab },
  footerAddress,
  footerPhone,
  footerEmail,
  socialLinks[]{ platform, url },
  footerCopyright,
  sectionFallbackImages[] ${imageProjection}
}`;

const SCHOLARSHIP_PAGE_QUERY = `*[_type == "financialAidPage"][0]{
  heroEyebrow,
  heroTitle,
  heroSubtitle,
  heroCtaButtons[]{ label, variant, formPage->{ "slug": slug.current } },
  scholarshipOverviewTitle,
  scholarshipOverviewBody,
  scholarshipOverviewImage ${imageProjection},
  howItWorksTitle,
  howItWorksSteps[]{ title, description },
  howItWorksImage ${imageProjection},
  meritNeedTitle,
  meritNeedIntro,
  meritNeedBullets,
  meritNeedImage ${imageProjection},
  meritNeedCta{ label, variant, formPage->{ "slug": slug.current } },
  quoteEyebrow,
  quote{ arabic, english, reference },
  closingCtaTitle,
  closingCtaSubtitle,
  closingCtaImage ${imageProjection},
  closingApplyCta{ label, variant, formPage->{ "slug": slug.current } },
  closingDonateCta{ label, variant, formPage->{ "slug": slug.current } },
  additionalContent,
  seo{ seoTitle, metaDescription }
}`;

const FORM_PAGE_BY_SLUG_QUERY = `*[_type == "formPage" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  intro,
  embedFormUrl,
  embedMinWidth,
  seo{ seoTitle, metaDescription }
}`;

const FORM_PAGE_SLUGS_QUERY = `*[_type == "formPage" && defined(slug.current)].slug.current`;

const THANK_YOU_PAGE_QUERY = `*[_type == "thankYouPage"] | order(_updatedAt desc)[0]{
  title,
  subtitle,
  body,
  primaryCtaLabel,
  primaryCtaPath,
  seo{ seoTitle, metaDescription }
}`;

// --- Fetch functions ---
export async function getSiteSettings(): Promise<SiteSettings | null> {
  return sanityClient.fetch<SiteSettings | null>(SITE_SETTINGS_QUERY);
}

export async function getScholarshipPage(): Promise<ScholarshipPage | null> {
  return sanityClient.fetch<ScholarshipPage | null>(SCHOLARSHIP_PAGE_QUERY);
}

export async function getFormPageBySlug(slug: string): Promise<FormPageDoc | null> {
  return sanityClient.fetch<FormPageDoc | null>(FORM_PAGE_BY_SLUG_QUERY, { slug });
}

export async function getFormPageSlugs(): Promise<string[]> {
  return sanityClient.fetch<string[]>(FORM_PAGE_SLUGS_QUERY);
}

export async function getThankYouPage(): Promise<ThankYouPageDoc | null> {
  return sanityClient.fetch<ThankYouPageDoc | null>(THANK_YOU_PAGE_QUERY);
}
