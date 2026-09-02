import Link from "next/link";
import { Button } from "@/components/ui/button";

interface CtaLinkProps {
  label: string;
  to: string;
  isExternal?: boolean;
  variant?: "primary" | "accent" | "outline";
  size?: "default" | "sm" | "lg" | "icon";
  compact?: boolean;
  pill?: boolean;
  className?: string;
}

export function CtaLink({
  label,
  to,
  isExternal = false,
  variant = "primary",
  size = "lg",
  compact = false,
  pill = false,
  className = "",
}: CtaLinkProps) {
  const isMailOrTel = /^mailto:|^tel:/i.test(to);
  const isHttpUrl = /^https?:\/\//i.test(to);
  const isExternalUrl = isExternal || isHttpUrl;

  const shape = pill ? "rounded-full" : "rounded-xl";
  const baseCompact = `${shape} border px-7 py-4 text-sm font-semibold min-h-[3rem] shadow-sm transition-all hover:shadow-md`;
  const baseProminent = `${shape} border px-10 py-6 md:px-12 md:py-7 text-sm md:text-[0.95rem] font-semibold min-h-[3.4rem] shadow-md transition-all hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background`;

  const variantStyles = compact
    ? {
        primary: `${baseCompact} border-[#D4A64A]/60 bg-gradient-to-br from-[#D4A64A] via-[#c49a42] to-[#b8893a] text-[#071a34] shadow-[0_0_24px_hsl(38_61%_56%/0.2)] hover:brightness-[1.06] focus-visible:ring-[#D4A64A]/50`,
        accent: `${baseCompact} border-navy/20 bg-gradient-to-br from-[#0d2d4f] via-[#0a2342] to-[#071a34] text-white shadow-sm ring-1 ring-[#D4A64A]/30 hover:ring-[#D4A64A]/50 focus-visible:ring-[#D4A64A]/40`,
        outline: `${baseCompact} border-navy/20 bg-white text-navy shadow-none hover:border-[#D4A64A]/50 hover:bg-[#D4A64A]/5 focus-visible:ring-[#D4A64A]/40`,
      }
    : {
        primary: `${baseProminent} border-[#D4A64A]/60 bg-gradient-to-br from-[#D4A64A] via-[#c49a42] to-[#b8893a] text-[#071a34] shadow-[0_0_28px_hsl(38_61%_56%/0.25)] hover:brightness-[1.06] focus-visible:ring-[#D4A64A]/50`,
        accent: `${baseProminent} border-navy/20 bg-gradient-to-br from-[#0d2d4f] via-[#0a2342] to-[#071a34] text-white shadow-md ring-1 ring-[#D4A64A]/30 hover:ring-[#D4A64A]/50 focus-visible:ring-[#D4A64A]/40`,
        outline: `${baseProminent} border-navy/20 bg-white text-navy shadow-none hover:border-[#D4A64A]/50 hover:bg-[#D4A64A]/5 focus-visible:ring-[#D4A64A]/40`,
      };

  const buttonClass = `${variantStyles[variant]} ${className}`;

  if (isMailOrTel) {
    return (
      <a href={to}>
        <Button size={size} className={buttonClass}>
          {label}
        </Button>
      </a>
    );
  }

  if (isExternalUrl && isHttpUrl) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer">
        <Button size={size} className={buttonClass}>
          {label}
        </Button>
      </a>
    );
  }

  return (
    <Link href={to}>
      <Button size={size} className={buttonClass}>
        {label}
      </Button>
    </Link>
  );
}
