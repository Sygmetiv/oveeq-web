import Link from "next/link";
import { format, getDictionary } from "@/lib/content/dictionary";
import { servicePath } from "@/lib/content/links";
import type { Service, ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import ServiceArt from "../ServiceArt";
import Section, { type SectionTone } from "./Section";

/** Three oval cards linking to other services (name and summary come from the catalog). */
export default function RelatedServices({ head, services, locale, id = "related", tone = "tint" }: { head: NonNullable<ServicePage["related"]>; services: Service[]; locale: Locale; id?: string; tone?: SectionTone }) {
  if (!services.length) return null;
  const t = getDictionary(locale).services.sec;
  return (
    <Section id={id} head={head} tone={tone}>
      <ul className="sx-rel" aria-label={t.relatedAria}>
        {services.map((s) => (
          <li key={s.slug}>
            <Link className="sx-rel-card" href={`/${locale}${servicePath(s)}`} aria-label={format(t.relatedOpen, { name: s.name })}>
              <ServiceArt name={s.art} className="sx-rel-art" />
              <span className="sx-rel-name">{s.name}</span>
              <span className="sx-rel-text">{s.summary}</span>
              <span className="sx-rel-more" aria-hidden="true">{t.learnMore}<svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
