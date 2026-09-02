import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { NavLink as NavLinkFields } from "@/lib/sanityQueries";

export function isExternalNavigationTarget(to: string): boolean {
  return /^https?:\/\//i.test(to) || to.startsWith("mailto:") || to.startsWith("tel:");
}

export type NavLinkContext = "header-desktop" | "header-mobile" | "footer";

const headerDesktopText =
  "rounded-lg px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-navy";
const headerMobileText =
  "block rounded-lg px-4 py-3.5 text-base font-medium text-muted-foreground transition-colors hover:text-navy";
const footerText = "text-sm text-secondary-foreground/60 hover:text-primary transition-colors";

function textClasses(context: NavLinkContext, isActive: boolean): string {
  const active = isActive ? "text-primary font-semibold" : "";
  if (context === "header-desktop") return cn(headerDesktopText, active);
  if (context === "header-mobile") return cn(headerMobileText, active);
  return cn(footerText, active && "text-primary font-medium");
}

function buttonClassName(context: NavLinkContext): string {
  const base =
    "rounded-xl border border-[#D4A64A]/60 bg-gradient-to-br from-[#D4A64A] via-[#c49a42] to-[#b8893a] font-semibold text-[#071a34] shadow-[0_0_20px_hsl(38_61%_56%/0.2)] hover:brightness-[1.06]";
  if (context === "header-desktop") return cn(base, "shrink-0 px-6 py-2 text-sm");
  if (context === "header-mobile") return cn(base, "w-full py-2.5 text-sm");
  return cn(base, "h-10 px-5 text-sm md:text-sm");
}

export interface ConfigurableNavLinkProps {
  link: NavLinkFields;
  context: NavLinkContext;
  isActive: boolean;
  onNavigate?: () => void;
}

export function ConfigurableNavLink({ link, context, isActive, onNavigate }: ConfigurableNavLinkProps) {
  const external = isExternalNavigationTarget(link.to);
  const newTab = link.openInNewTab === true;
  const target = newTab ? "_blank" : undefined;
  const rel = newTab ? "noopener noreferrer" : undefined;
  const displayAsButton = link.displayAsButton === true;

  const textCn = textClasses(context, isActive);
  const btnCn = buttonClassName(context);

  if (displayAsButton) {
    if (external) {
      return (
        <Button asChild className={btnCn}>
          <a href={link.to} target={target} rel={rel} onClick={onNavigate}>
            {link.label}
          </a>
        </Button>
      );
    }
    return (
      <Button asChild className={btnCn}>
        <Link href={link.to} target={target} rel={rel} onClick={onNavigate}>
          {link.label}
        </Link>
      </Button>
    );
  }

  if (external) {
    return (
      <a href={link.to} className={textCn} target={target} rel={rel} onClick={onNavigate}>
        {link.label}
      </a>
    );
  }

  return (
    <Link href={link.to} className={textCn} onClick={onNavigate} target={target} rel={rel}>
      {link.label}
    </Link>
  );
}
