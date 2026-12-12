"use client";

import { usePathname } from "next/navigation";
import logo from "@/assets/logo.png";
import type { NavLink as NavLinkFields, SiteSettings } from "@/lib/sanityQueries";
import { SITE_NAME } from "@/lib/site";
import { ConfigurableNavLink } from "@/components/layout/ConfigurableNavLink";
import { DecorativeArabic } from "@/components/layout/DecorativeArabic";

export interface FooterProps {
  siteSettings: SiteSettings | null;
}

export function Footer({ siteSettings }: FooterProps) {
  const pathname = usePathname();

  const tagline =
    siteSettings?.footerTagline ??
    `Supporting families in pursuit of Qur'anic education through the ${SITE_NAME}.`;
  const quickLinks = (siteSettings?.footerQuickLinks ?? []) as NavLinkFields[];
  const address = siteSettings?.footerAddress?.trim();
  const phone = siteSettings?.footerPhone?.trim();
  const email = siteSettings?.footerEmail?.trim();
  const socialLinks = siteSettings?.socialLinks ?? [];
  const copyright =
    siteSettings?.footerCopyright ?? `© {year} ${SITE_NAME}. All rights reserved.`;
  const copyrightText = copyright.includes("{year}")
    ? copyright.replace("{year}", String(new Date().getFullYear()))
    : copyright;

  const hasContactDetails = Boolean(address || phone || email);
  const hasContactSection = hasContactDetails || socialLinks.length > 0;

  return (
    <footer className="relative overflow-hidden border-t border-navy/20 bg-navy text-secondary-foreground">
      <DecorativeArabic variant="bandLeft" opacity={0.05} />
      <div className="geometric-divider" />
      <div className="container relative z-10 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logo.src} alt="" className="h-11 w-auto" />
              <span className="text-lg font-semibold">{SITE_NAME}</span>
            </div>
            <p className="text-sm leading-relaxed text-secondary-foreground/70">{tagline}</p>
          </div>

          {quickLinks.length > 0 && (
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-secondary-foreground/90">Links</h4>
              <ul className="space-y-2.5">
                {quickLinks.map((link, index) => (
                  <li key={`${link.label}-${link.to}-${index}`}>
                    <ConfigurableNavLink
                      link={link}
                      context="footer"
                      isActive={pathname === link.to}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasContactSection && (
            <div>
              {hasContactDetails && (
                <>
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-secondary-foreground/90">
                    Contact
                  </h4>
                  <ul className="space-y-3">
                    {address && <li className="text-sm text-secondary-foreground/60">{address}</li>}
                    {phone && (
                      <li className="text-sm text-secondary-foreground/60">
                        <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-primary transition-colors">
                          {phone}
                        </a>
                      </li>
                    )}
                    {email && (
                      <li className="text-sm text-secondary-foreground/60">
                        <a href={`mailto:${email}`} className="hover:text-primary transition-colors">
                          {email}
                        </a>
                      </li>
                    )}
                  </ul>
                </>
              )}
              {socialLinks.length > 0 && (
                <div className={hasContactDetails ? "mt-4" : undefined}>
                  {!hasContactDetails && (
                    <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-secondary-foreground/90">
                      Connect
                    </h4>
                  )}
                  <div className="flex flex-wrap items-center gap-2">
                    {socialLinks.map((s) => (
                      <a
                        key={s.platform + s.url}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-secondary-foreground/20 px-2.5 py-1 text-xs uppercase tracking-wide text-secondary-foreground/70 transition-colors hover:border-primary/40 hover:text-primary"
                        aria-label={s.platform}
                      >
                        {s.platform}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="geometric-divider mt-10 mb-6" />
        <p className="text-center text-xs text-secondary-foreground/40">{copyrightText}</p>
      </div>
    </footer>
  );
}
