import Link from "next/link";
import { format, getDictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import type { SectionTone } from "./Section";

/** Overview, two columns: a dark oval tagline card with a pill button, and the intro paragraphs. */
export default function ServiceOverview({ data, locale, topic, id = "overview", tone = "light" }: { data: NonNullable<ServicePage["overview"]>; locale: Locale; topic: string; id?: string; tone?: SectionTone }) {
  const t = getDictionary(locale).services.sec;
  return (
    <section className={`sv-section hw-sec${tone === "tint" ? " hw-sec-tint" : ""}`} id={id} aria-label={data.tagline} data-nav="light">
      <div className="sv-wrap sx-ov">
        <div className="sx-tag">
          <p className="sx-tag-text">{data.tagline}</p>
          <Link href={quoteHref(locale, format(t.consultTopic, { name: topic }))} className="tx-btn tx-btn-on-cta sv-btn sx-tag-btn"><span>{data.cta}</span></Link>
        </div>
        <div className="sx-ov-copy">
          {data.paragraphs.map((p) => <p key={p} className="sx-ov-p">{p}</p>)}
        </div>
      </div>
    </section>
  );
}
