import Link from "next/link";

/** Breadcrumb trail for dark heroes. The last item is the current page (not a link). */
export default function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <div role="navigation" aria-label="Breadcrumb">
      <ol className="ds-trail">
        {items.map((i, n) => (
          <li key={i.label} aria-current={n === items.length - 1 ? "page" : undefined}>
            {i.href ? <Link href={i.href}>{i.label}</Link> : i.label}
          </li>
        ))}
      </ol>
    </div>
  );
}
