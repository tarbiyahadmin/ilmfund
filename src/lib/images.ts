import { urlFor } from "@/lib/sanity";

export type SanityImageSource = {
  _type?: string;
  asset?: { _id?: string; url?: string };
  hotspot?: unknown;
  crop?: unknown;
};

export function isSanityImage(value: unknown): value is SanityImageSource {
  return (
    typeof value === "object" &&
    value !== null &&
    "asset" in value &&
    !!(value as SanityImageSource).asset
  );
}

export function buildSanityImageUrl(
  image: SanityImageSource | null | undefined,
  width: number,
  height: number,
): string | null {
  if (!isSanityImage(image)) {
    return null;
  }

  return urlFor(image).width(width).height(height).fit("max").auto("format").url();
}

export function resolveSectionImageUrl(
  cmsImage: SanityImageSource | null | undefined,
  fallbackUrls: string[],
  index: number,
  width: number,
  height: number,
): string | null {
  const cmsUrl = buildSanityImageUrl(cmsImage, width, height);
  if (cmsUrl) {
    return cmsUrl;
  }

  if (fallbackUrls.length === 0) {
    return null;
  }

  return fallbackUrls[index % fallbackUrls.length] ?? null;
}

export function buildFallbackImageUrls(
  images: SanityImageSource[] | null | undefined,
): string[] {
  if (!images?.length) {
    return [];
  }

  return images
    .map((image) => buildSanityImageUrl(image, 1600, 1200))
    .filter((url): url is string => Boolean(url));
}
