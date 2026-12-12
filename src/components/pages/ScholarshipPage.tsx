"use client";

import type { ComponentProps } from "react";
import { motion } from "framer-motion";
import { PortableText } from "@portabletext/react";
import type { ScholarshipPage as ScholarshipPageData, Hadith } from "@/lib/sanityQueries";
import { resolveSectionImageUrl } from "@/lib/images";
import { resolveCtaButtonTarget } from "@/lib/ctaDestinations";
import { SITE_NAME } from "@/lib/site";
import { PageTitle } from "@/components/layout/PageTitle";
import { DecorativeArabic } from "@/components/layout/DecorativeArabic";
import { ImageSoftFade } from "@/components/ui/ImageSoftFade";
import { CtaLink } from "@/components/CtaLink";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const heroFadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const heroStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const DEFAULT_HERO_EYEBROW = `— ${SITE_NAME} —`;
const DEFAULT_HERO_TITLE = "Opening Doors to Qur'anic Education";
const DEFAULT_HERO_SUBTITLE =
  "Financial circumstances should not stand between a sincere learner and sound Qur'anic education. Explore how our scholarship can support your family's journey.";

const DEFAULT_OVERVIEW_TITLE = "Scholarship overview";
const DEFAULT_OVERVIEW_BODY = `The ${SITE_NAME} reflects our belief that financial circumstances should not stand between a sincere learner and sound Qur'anic education. Awards are funded through community generosity and administered with care, discretion, and fairness.

Whether your family is enrolling in weekend enrichment or a structured full-time track, we invite you to explore this pathway and speak with us early in your planning.`;

const DEFAULT_HOW_TITLE = "How it works";
const DEFAULT_STEPS = [
  {
    title: "Request information",
    description: "Reach out to our team with your program interest and timeline.",
  },
  {
    title: "Submit your application",
    description: "Complete the financial assistance application during the published enrollment window. Supporting details are kept confidential.",
  },
  {
    title: "Holistic review",
    description: "A small committee reviews each request with attention to both household circumstances and the student's readiness and commitment.",
  },
  {
    title: "Decision & enrollment",
    description: "You will receive a clear, private response. Awards align with institute policy and may be reviewed periodically.",
  },
];

const DEFAULT_MERIT_TITLE = "Merit and need";
const DEFAULT_MERIT_INTRO =
  "We do not treat financial aid as a single score or checkbox. Need is understood in context—family size, obligations, and seasonal changes—while merit acknowledges effort, character, and steady engagement with learning.";
const DEFAULT_MERIT_BULLETS = [
  "Need is assessed through the confidential materials families provide; only designated staff review this information.",
  "Merit includes attendance, attitude, and progression appropriate to the student's level—not competition with peers.",
  "Awards aim to complement family commitment; we may suggest a personalized contribution plan when helpful.",
  "Previous support does not guarantee the same award in a new term; circumstances and enrollment may change.",
];

const DEFAULT_QUOTE_EYEBROW = "Sadaqah Jariyah";
const DEFAULT_QUOTE: Hadith = {
  english:
    "When a person dies, his deeds come to an end except for three: ongoing charity, beneficial knowledge, or a righteous child who prays for him.",
  reference: "Sahih Muslim",
};

const DEFAULT_CLOSING_TITLE = "Fuel lasting reward";
const DEFAULT_CLOSING_SUBTITLE =
  "Your zakāh and general donations help keep tuition accessible for neighbors who long to learn but face genuine hardship. Supporting this fund is an investment in Qur'anic literacy across generations.";

function SectionImage({
  src,
  alt,
  className,
}: {
  src: string | null;
  alt: string;
  className?: string;
}) {
  if (!src) {
    return <div className={`section-image-placeholder ${className ?? ""}`} role="img" aria-label={alt} />;
  }

  return (
    <img src={src} alt={alt} className={`h-full w-full object-cover ${className ?? ""}`} loading="lazy" />
  );
}

export interface ScholarshipPageProps {
  page: ScholarshipPageData | null;
  fallbackImageUrls: string[];
}

export function ScholarshipPage({ page, fallbackImageUrls }: ScholarshipPageProps) {
  const img = (
    cms: ScholarshipPageData["scholarshipOverviewImage"],
    i: number,
    w: number,
    h: number,
  ) => resolveSectionImageUrl(cms, fallbackImageUrls, i, w, h);

  const heroEyebrow = page?.heroEyebrow ?? DEFAULT_HERO_EYEBROW;
  const heroTitle = page?.heroTitle ?? DEFAULT_HERO_TITLE;
  const heroSubtitle = page?.heroSubtitle ?? DEFAULT_HERO_SUBTITLE;
  const heroCtaButtons = page?.heroCtaButtons?.length ? page.heroCtaButtons : [];

  const scholarshipOverviewTitle = page?.scholarshipOverviewTitle ?? DEFAULT_OVERVIEW_TITLE;
  const scholarshipOverviewBody = page?.scholarshipOverviewBody ?? DEFAULT_OVERVIEW_BODY;
  const howItWorksTitle = page?.howItWorksTitle ?? DEFAULT_HOW_TITLE;
  const howItWorksSteps = page?.howItWorksSteps?.length ? page.howItWorksSteps : DEFAULT_STEPS;
  const meritNeedTitle = page?.meritNeedTitle ?? DEFAULT_MERIT_TITLE;
  const meritNeedIntro = page?.meritNeedIntro ?? DEFAULT_MERIT_INTRO;
  const meritNeedBullets = page?.meritNeedBullets?.length ? page.meritNeedBullets : DEFAULT_MERIT_BULLETS;
  const quoteEyebrow = page?.quoteEyebrow ?? DEFAULT_QUOTE_EYEBROW;
  const quote =
    page?.quote && (page.quote.english?.trim() || page.quote.arabic?.trim()) ? page.quote : DEFAULT_QUOTE;
  const closingCtaTitle = page?.closingCtaTitle ?? DEFAULT_CLOSING_TITLE;
  const closingCtaSubtitle = page?.closingCtaSubtitle ?? DEFAULT_CLOSING_SUBTITLE;
  const meritNeedCta = page?.meritNeedCta;
  const applyCta = page?.closingApplyCta;
  const donateCta = page?.closingDonateCta;

  const meritNeedTarget = meritNeedCta ? resolveCtaButtonTarget(meritNeedCta) : null;
  const applyTarget = applyCta ? resolveCtaButtonTarget(applyCta) : null;
  const donateTarget = donateCta ? resolveCtaButtonTarget(donateCta) : null;

  const overviewImage = img(page?.scholarshipOverviewImage, 1, 960, 720);
  const howItWorksImage = img(page?.howItWorksImage, 2, 960, 720);
  const meritNeedImage = img(page?.meritNeedImage, 3, 1600, 1000);
  const closingImage = img(page?.closingCtaImage, 9, 1600, 900);

  return (
    <main>
      <section className="section-hero relative flex min-h-[100svh] items-center justify-center overflow-hidden">
        <div className="hero-editorial-grid pointer-events-none absolute inset-0" aria-hidden />
        <DecorativeArabic variant="full" opacity={0.045} className="z-[1]" />
        <div className="hero-glow-center pointer-events-none absolute inset-0" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-white/0 to-background"
          aria-hidden
        />

        <div className="container relative z-10 flex justify-center py-16 pb-24 md:py-20 md:pb-28 lg:py-24 lg:pb-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={heroStagger}
            className="mx-auto flex w-full max-w-3xl -translate-y-3 flex-col items-center text-center md:max-w-4xl md:-translate-y-4 lg:max-w-[46rem] lg:-translate-y-5"
          >
            <motion.p variants={heroFadeUp} className="hero-eyebrow-pill mb-8 md:mb-10">
              <span className="hero-eyebrow-dot" aria-hidden />
              <span>{heroEyebrow}</span>
            </motion.p>

            <motion.h1
              variants={heroFadeUp}
              className="hero-headline-gradient text-balance text-4xl font-semibold leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl"
            >
              {heroTitle}
            </motion.h1>

            <motion.p
              variants={heroFadeUp}
              className="mt-7 max-w-2xl text-balance text-lg leading-[1.85] text-muted-foreground md:mt-8 md:text-xl md:leading-[1.9]"
            >
              {heroSubtitle}
            </motion.p>

            {heroCtaButtons.length > 0 && (
              <motion.div
                variants={heroFadeUp}
                className="mt-9 flex flex-wrap items-center justify-center gap-3.5 md:mt-10"
              >
                {heroCtaButtons.map((btn, i) => {
                  const to = resolveCtaButtonTarget(btn);
                  if (!to) return null;
                  const variant = btn.variant ?? (i === 0 ? "primary" : "outline");
                  return (
                    <CtaLink
                      key={`${to}-${i}`}
                      label={btn.label}
                      to={to}
                      variant={variant}
                      compact
                      pill
                    />
                  );
                })}
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      <div className="section-soft-radial relative overflow-hidden pattern-stars pb-0">
        <DecorativeArabic variant="corner" opacity={0.04} />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_52%_50%,transparent_20%,hsl(var(--background)/0.85)_100%)]"
          aria-hidden
        />

        <div className="section-y container relative z-10 space-y-20 md:space-y-28">
          <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <PageTitle
              headingLevel="h2"
              title={scholarshipOverviewTitle}
              subtitle="We partner with families to make meaningful Qur'anic learning accessible with dignity, clarity, and care."
            />
            <div className="grid min-w-0 gap-8 md:grid-cols-2 md:items-start md:gap-10">
              <p className="whitespace-pre-line text-base leading-relaxed text-muted-foreground md:text-lg">
                {scholarshipOverviewBody}
              </p>
              <ImageSoftFade className="relative aspect-[4/3] w-full max-w-xl overflow-hidden rounded-2xl shadow-lg ring-1 ring-border/40 md:mx-0 md:max-w-none">
                <SectionImage
                  src={overviewImage}
                  alt={`${scholarshipOverviewTitle} — scholarship program imagery`}
                />
              </ImageSoftFade>
            </div>
            {applyCta && applyTarget && (
              <div className="mt-8 flex justify-start">
                <CtaLink label={applyCta.label} to={applyTarget} variant={applyCta.variant ?? "primary"} />
              </div>
            )}
          </motion.section>

          <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="heading-section-sm mb-4">{howItWorksTitle}</h2>
            <div className="geometric-divider mb-8 w-16" />
            <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-12">
              <ol className="space-y-6">
                {howItWorksSteps.map((step, i) => (
                  <li key={step.title ?? i} className="glass-surface flex gap-4 p-4 md:p-5">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-sm font-bold text-primary"
                      aria-hidden
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                      {step.description && (
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                          {step.description}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
              <ImageSoftFade className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-border/40 lg:aspect-auto lg:min-h-[280px]">
                <SectionImage src={howItWorksImage} alt={`${howItWorksTitle} — students learning Qur'an`} />
              </ImageSoftFade>
            </div>
            {donateCta && donateTarget && (
              <div className="mt-8 flex justify-start">
                <CtaLink label={donateCta.label} to={donateTarget} variant={donateCta.variant ?? "accent"} />
              </div>
            )}
          </motion.section>

          <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="heading-section-sm mb-4">{meritNeedTitle}</h2>
            <div className="geometric-divider mb-6 w-16" />
            <div className="grid min-w-0 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <ImageSoftFade className="relative order-2 aspect-[16/10] overflow-hidden rounded-2xl shadow-lg ring-1 ring-border/40 lg:order-1 lg:col-span-7">
                <SectionImage src={meritNeedImage} alt={`${meritNeedTitle} — scholarship recipients`} />
              </ImageSoftFade>
              <div className="order-1 lg:order-2 lg:col-span-5">
                <p className="mb-6 whitespace-pre-line text-base leading-relaxed text-muted-foreground md:text-lg">
                  {meritNeedIntro}
                </p>
                <ul className="space-y-3">
                  {meritNeedBullets.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {meritNeedCta && meritNeedTarget && (
              <div className="mt-8 flex justify-start">
                <CtaLink label={meritNeedCta.label} to={meritNeedTarget} variant={meritNeedCta.variant ?? "primary"} />
              </div>
            )}
          </motion.section>

          {(quote.arabic || quote.english) && (
            <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="glass-surface relative overflow-hidden p-6 md:p-10">
                <div
                  className="gold-accent-radial pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full opacity-50 blur-3xl"
                  aria-hidden
                />
                <DecorativeArabic variant="corner" opacity={0.06} />
                <p className="relative z-10 mb-4 text-center text-xs font-medium uppercase tracking-[0.22em] text-primary">
                  {quoteEyebrow}
                </p>
                <blockquote className="relative z-10 mx-auto max-w-3xl space-y-4 text-center">
                  {quote.arabic && (
                    <p className="font-arabic text-2xl leading-loose text-foreground/90 md:text-3xl" dir="rtl">
                      {quote.arabic}
                    </p>
                  )}
                  {quote.english && (
                    <p className="text-lg italic leading-relaxed text-muted-foreground md:text-xl">
                      &ldquo;{quote.english}&rdquo;
                    </p>
                  )}
                  {quote.reference && (
                    <footer className="text-sm text-muted-foreground/85 md:text-base">— {quote.reference}</footer>
                  )}
                </blockquote>
              </div>
            </motion.section>
          )}

          {page?.additionalContent && page.additionalContent.length > 0 && (
            <section>
              <div className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground">
                <PortableText value={page.additionalContent as ComponentProps<typeof PortableText>["value"]} />
              </div>
            </section>
          )}
        </div>
      </div>

      <section className="section-y relative mt-16 min-h-[260px] w-full overflow-hidden bg-secondary pattern-dark text-secondary-foreground md:mt-20">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071a34] via-[#0a2342] to-[#0d2d4f]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_75%_at_30%_48%,hsl(38_61%_56%/0.14),transparent_58%)]"
          aria-hidden
        />
        <DecorativeArabic variant="bandLeft" opacity={0.08} />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[68%] bg-gradient-to-r from-[#071a34]/0 via-[#071a34]/50 to-[#071a34] md:block"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[min(54%,620px)] md:block"
          aria-hidden
        >
          <div
            className="relative h-full w-full"
            style={{
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 16%, rgba(0,0,0,0.82) 30%, #000 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)",
              WebkitMaskComposite: "source-in",
              maskImage:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 16%, rgba(0,0,0,0.82) 30%, #000 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)",
              maskComposite: "intersect",
            }}
          >
            <SectionImage
              src={closingImage}
              alt={`${closingCtaTitle} — community support for Qur'anic education`}
              className="min-h-[300px] opacity-[0.75] object-center"
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-[#071a34]/0 to-[#071a34]/85 mix-blend-multiply"
            aria-hidden
          />
        </div>

        <div className="container relative z-10 space-y-8 text-center md:space-y-10">
          <h2 className="heading-section-on-dark mx-auto max-w-4xl leading-tight">{closingCtaTitle}</h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-secondary-foreground/85 md:text-xl md:leading-relaxed">
            {closingCtaSubtitle}
          </p>
          {(applyCta && applyTarget) || (donateCta && donateTarget) ? (
            <div className="flex flex-wrap justify-center gap-5 pt-4">
              {applyCta && applyTarget && (
                <CtaLink label={applyCta.label} to={applyTarget} variant={applyCta.variant ?? "primary"} />
              )}
              {donateCta && donateTarget && (
                <CtaLink label={donateCta.label} to={donateTarget} variant={donateCta.variant ?? "accent"} />
              )}
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
