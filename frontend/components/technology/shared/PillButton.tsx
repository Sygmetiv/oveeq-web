import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Pill-shaped button/link in the OVEEQ style.
 * primary: oveeq blue gradient · ghost: outline on dark sections · outline: outline on light sections.
 * Buttons keep the OVEEQ blue on every vendor theme so white text always has enough contrast.
 */
export default function PillButton({
  href,
  variant = "primary",
  children,
  className = "",
}: {
  href: string;
  variant?: "primary" | "ghost" | "outline";
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`tx-btn tx-btn-${variant} ${className}`.trim()}>
      {children}
    </Link>
  );
}
