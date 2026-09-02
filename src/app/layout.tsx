import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { getSiteSettings } from "@/lib/sanityQueries";
import { buildRootMetadata } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GlobalGrain } from "@/components/layout/GlobalGrain";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = buildRootMetadata();

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const siteSettings = await getSiteSettings();

  return (
    <html lang="en" className={inter.variable}>
      <body>
        <div className="relative flex min-h-screen flex-1 flex-col">
          <GlobalGrain />
          <Header navLinks={siteSettings?.navLinks ?? []} />
          <div className="relative z-10 flex-1">{children}</div>
          <Footer siteSettings={siteSettings} />
        </div>
      </body>
    </html>
  );
}
