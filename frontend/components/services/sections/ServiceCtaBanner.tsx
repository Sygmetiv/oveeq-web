import { CONTACT } from "@/lib/site";
import { getDictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { ServiceCta, ServicePage } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";

/** Closing banner on a dark band: a large rounded card with three contact pills (call, WhatsApp, quote). Links come from lib/site.ts and the quote form. */
export default function ServiceCtaBanner({ cta, labels, locale, topic }: { cta: ServiceCta; labels: NonNullable<ServicePage["contact"]>; locale: Locale; topic: string }) {
  const t = getDictionary(locale).services.sec;
  return (
    <section className="sv-section hw-band sx-cta-sec" data-nav="light" aria-label={cta.tag}>
      <div className="sv-wrap">
        <div className="sv-cta sx-cta">
          <div className="sv-cta-copy">
            <span className="sv-cta-tag">{cta.tag}</span>
            <p className="sv-cta-title">{cta.title}</p>
          </div>
          <div className="sx-cta-pills" role="group" aria-label={t.contactAria}>
            <a className="tx-btn tx-btn-outline sv-btn sx-cta-pill sx-cta-ghost" href={CONTACT.phoneHref} aria-label={`${t.callAria}: ${CONTACT.phoneLabel}`}>
              <span>{labels.call}</span>
            </a>
            <a className="tx-btn tx-btn-outline sv-btn sx-cta-pill sx-cta-ghost" href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label={t.whatsappAria}>
              <span>{labels.whatsapp}</span>
            </a>
            <a className="tx-btn tx-btn-on-cta sv-btn sx-cta-pill" href={quoteHref(locale, topic)}>
              <span>{labels.quote}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
