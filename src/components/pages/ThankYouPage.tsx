"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PortableText } from "@portabletext/react";
import { Button } from "@/components/ui/button";
import type { ThankYouPageDoc } from "@/lib/sanityQueries";
import { PageTitle } from "@/components/layout/PageTitle";
import { DecorativeArabic } from "@/components/layout/DecorativeArabic";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export interface ThankYouPageProps {
  page: ThankYouPageDoc | null;
}

export function ThankYouPage({ page }: ThankYouPageProps) {
  const title = page?.title?.trim() || "Thank you";
  const subtitle =
    page?.subtitle?.trim() ||
    "Your submission was received. We appreciate you taking the time to connect with Milton Qur'an Institute.";
  const body = page?.body;
  const ctaLabel = page?.primaryCtaLabel?.trim() || "Back to home";
  const ctaPath = page?.primaryCtaPath?.trim() || "/";

  return (
    <main className="section-soft-radial section-y relative overflow-hidden">
      <DecorativeArabic variant="full" opacity={0.034} />
      <div className="container relative z-10 max-w-3xl">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <PageTitle title={title} subtitle={subtitle} />

          {body && body.length > 0 && (
            <div className="prose prose-lg mt-8 max-w-none text-left prose-p:text-muted-foreground mb-10 md:mt-10">
              <PortableText value={body as ComponentProps<typeof PortableText>["value"]} />
            </div>
          )}

          <div className="mt-10 flex justify-center md:mt-12">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-2xl border-navy/20 bg-white px-10 py-6 text-base font-medium text-navy shadow-sm hover:border-primary/40 hover:bg-primary/5"
            >
              <Link href={ctaPath.startsWith("/") ? ctaPath : `/${ctaPath}`}>{ctaLabel}</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
