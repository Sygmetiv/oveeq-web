import FaqList, { type FaqItem } from "./FaqList";
import { faqJsonLd } from "./faqJsonLd";
import SectionHead from "./SectionHead";

export type FaqContent = { eyebrow: string; title: string; accent: string; lead?: string; items: FaqItem[]; verified?: boolean };

/**
 * Infrastructure FAQ section (vendor pages and the category page): light oval cards, the shared tx- section head.
 * Renders nothing when there are no items, so a missing translation never leaves an empty box.
 */
export default function VendorFaq({ id = "tx-faq", faq, aria }: { id?: string; faq: FaqContent; aria: string }) {
  if (!faq.items.length) return null;
  const ld = faqJsonLd({ items: faq.items, verified: !!faq.verified });
  return (
    <section className="tx-section tx-faq-sec" id={id} data-nav="light">
      <SectionHead eyebrow={faq.eyebrow} title={faq.title} accent={faq.accent} lead={faq.lead} />
      <FaqList id={id} items={faq.items} aria={aria} prefix="tx-faq" />
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />}
    </section>
  );
}
