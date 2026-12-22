import Link from "next/link";
import type { ReactNode } from "react";

/** A card. With `href` the whole card is one link; without it, put links inside (see CardLinks). */
export default function Card({
  title,
  href,
  dark = false,
  className = "",
  children,
}: {
  title?: ReactNode;
  href?: string;
  dark?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const cls = `ds-card${dark ? " ds-card--dark" : ""}${className ? " " + className : ""}`;
  const body = (
    <>
      {title && <h3 className="ds-h3">{title}</h3>}
      {children}
    </>
  );
  return href ? (
    <Link href={href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** A list of links inside a card (each link is a 44px-high target). */
export function CardLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <ul className="ds-card__list">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href}>{l.label}</Link>
        </li>
      ))}
    </ul>
  );
}
