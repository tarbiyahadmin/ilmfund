import type { Metadata } from "next";
import { getThankYouPage } from "@/lib/sanityQueries";
import { buildPageMetadata } from "@/lib/seo";
import { ThankYouPage } from "@/components/pages/ThankYouPage";

export const dynamic = "force-static";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getThankYouPage();
  const title = page?.title?.trim() || "Thank you";

  return buildPageMetadata({
    seo: page?.seo,
    fallbackTitle: title,
    path: "/thank-you",
  });
}

export default async function ThankYouRoute() {
  const page = await getThankYouPage();

  return <ThankYouPage page={page} />;
}
