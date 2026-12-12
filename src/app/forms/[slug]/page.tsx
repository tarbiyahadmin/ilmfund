import type { Metadata } from "next";
import Link from "next/link";
import { getFormPageBySlug, getFormPageSlugs } from "@/lib/sanityQueries";
import { buildPageMetadata } from "@/lib/seo";
import { FormPageShell } from "@/components/forms/FormPageShell";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/layout/PageTitle";

export const dynamic = "force-static";

export async function generateStaticParams() {
  const slugs = await getFormPageSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getFormPageBySlug(slug);

  if (!page) {
    return buildPageMetadata({
      fallbackTitle: "Form not found",
      path: `/forms/${slug}`,
    });
  }

  return buildPageMetadata({
    seo: page.seo,
    fallbackTitle: page.title,
    path: `/forms/${slug}`,
  });
}

export default async function FormPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getFormPageBySlug(slug);

  if (!page) {
    return (
      <div className="container mx-auto max-w-lg py-20">
        <PageTitle title="Form not found" subtitle="This form page may have been moved or removed." />
        <div className="mt-10 flex justify-center">
          <Button asChild variant="default" className="rounded-2xl font-semibold">
            <Link href="/">Back to home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <FormPageShell
      title={page.title}
      intro={page.intro}
      embedSource={page.embedFormUrl}
      embedMinWidth={page.embedMinWidth}
    />
  );
}
