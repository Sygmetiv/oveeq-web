import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "on-dark" | "white";

/**
 * The one button. Use a single `primary` per screen; everything else is `secondary`
 * (light backgrounds) or `on-dark` (dark backgrounds). Internal paths use next/link.
 */
export default function Button({
  href,
  variant = "secondary",
  className = "",
  children,
  ...rest
}: {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href">) {
  const cls = `ds-btn ds-btn--${variant}${className ? " " + className : ""}`;
  const internal = href.startsWith("/") && !href.startsWith("//");
  return internal ? (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  ) : (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}
