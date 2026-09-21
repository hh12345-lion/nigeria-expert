import Image from "next/image";
import { BRAND } from "@/lib/brand";

type LogoVariant = "primary" | "inverse" | "mark";
type LogoSize = "sm" | "md" | "lg";

interface BrandLogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  className?: string;
}

const LOCKUP = {
  sm: { width: 160, height: 38 },
  md: { width: 200, height: 48 },
  lg: { width: 260, height: 62 },
} as const;

const MARK = {
  sm: { width: 28, height: 30 },
  md: { width: 36, height: 38 },
  lg: { width: 48, height: 50 },
} as const;

/** Official NigeriaExpert lockup / logomark. */
export function BrandLogo({
  variant = "primary",
  size = "md",
  className = "",
}: BrandLogoProps) {
  if (variant === "mark") {
    const m = MARK[size];
    return (
      <span className={`inline-flex ${className}`} aria-label={BRAND.name}>
        <Image
          src={BRAND.assets.logomark}
          alt=""
          width={m.width}
          height={m.height}
          className="h-auto w-auto"
          priority
        />
      </span>
    );
  }

  const s = LOCKUP[size];
  const src = variant === "inverse" ? BRAND.assets.lockupInverse : BRAND.assets.lockup;

  return (
    <span className={`inline-flex ${className}`}>
      <Image
        src={src}
        alt={BRAND.name}
        width={s.width}
        height={s.height}
        className="h-auto max-w-full w-auto"
        priority
      />
    </span>
  );
}
