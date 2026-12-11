import Link from "next/link";
import { getDictionary } from "@/lib/content/dictionary";
import type { Locale } from "@/lib/i18n";

/** Soft pill row: Home › Services › Pillar › Service. The last item is the current page. (The BreadcrumbList JSON-LD is written by the page.) */
export default function Breadcrumb({ locale, trail }: { locale: Locale; trail: { name: string; href?: string }[] }) {
  const t = getDictionary(locale).services.sec;
  const items = [{ name: t.home, href: `/${locale}` }, { name: getDictionary(locale).services.sections.services, href: `/${locale}/services` }, ...trail];
  return (
    <div className="sv-crumbs" role="navigation" aria-label={t.breadcrumbAria}>
      <ol>
        {items.map((it, i) => (
          <li key={`${it.name}-${i}`}>
            {it.href && i < items.length - 1 ? <Link href={it.href}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}
