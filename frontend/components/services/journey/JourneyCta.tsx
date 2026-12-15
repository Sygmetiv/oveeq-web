import PillButton from "@/components/technology/shared/PillButton";
import { getDictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { ServiceCta } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";

/** Closing banner of the Professional pages: the same pill strip as the other Services pages, with the thread ending in a glowing node and Call / WhatsApp pills. */
export default function JourneyCta({ cta, locale, topic }: { cta: ServiceCta; locale: Locale; topic: string }) {
  const t = getDictionary(locale).services.pro;
  return (
    <div className="tx-cta-wrap jr-cta" data-nav="dark">
      <span className="jr-end" aria-hidden="true"><span className="jr-end-line" /><span className="jr-end-node" /></span>
      <div className="tx-cta">
        <div>
          <div className="tx-cta-tag">{cta.tag}</div>
          <div className="tx-cta-title">{cta.title}</div>
        </div>
        <div className="jr-cta-actions">
          <PillButton href={quoteHref(locale, topic)} variant="ghost" className="tx-btn-on-cta">{cta.button} <span aria-hidden="true">→</span></PillButton>
          <a className="tx-btn tx-btn-ghost jr-cta-2" href={CONTACT.phoneHref}>{t.call}</a>
          <a className="tx-btn tx-btn-ghost jr-cta-2" href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
        </div>
      </div>
    </div>
  );
}
