export const SITE_NAME = "Ilm Fund Scholarship";

export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (url) {
    return url.replace(/\/$/, "");
  }
  return "https://ilmfund.org";
}
