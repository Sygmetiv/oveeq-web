import Link from "next/link";
import { format, getDictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CAPABILITY_ICONS } from "../art/SectionIcons";
import Section, { type SectionTone } from "./Section";
import SectionArt from "./SectionArt";

/** Numbered oval cards: filled icon, title, one line, and a "Talk to us" pill that opens the enquiry form with the topic filled in. */
export default function CapabilityCards({ data, locale, id = "capabilities", tone = "tint" }: { data: NonNullable<ServicePage["capabilities"]>; locale: Locale; id?: string; tone?: SectionTone }) {
  const t = getDictionary(locale).services.sec;
  return (
    <Section id={id} head={data} tone={tone}>
      <ul className={data.layout === "centered" ? "sx-caps sx-caps-c" : "sx-caps"}>
        {data.items.map((c, i) => (
          <li className="sx-cap" key={c.title}>
            <span className="sx-cap-no" aria-hidden="true">{i + 1}</span>
            <SectionArt className="sx-cap-ico" icon={CAPABILITY_ICONS[c.icon]} viewBox="0 0 160 130" />
            <h3 className="sx-cap-title">{c.title}</h3>
            <p className="sx-cap-text">{c.text}</p>
            <Link className="sx-pill" href={quoteHref(locale, c.title)} aria-label={format(t.talkAbout, { name: c.title })}>
              <span className="sx-pill-label">{t.talkToUs}</span>
              <svg className="sx-pill-arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
