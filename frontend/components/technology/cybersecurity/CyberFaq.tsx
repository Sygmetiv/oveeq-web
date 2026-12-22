import FaqList from "@/components/technology/shared/FaqList";
import type { FaqContent } from "@/components/technology/shared/VendorFaq";
import { faqJsonLd } from "@/components/technology/shared/faqJsonLd";
import CyberSectionHead from "./CyberSectionHead";

/**
 * Cybersecurity FAQ section: dark console panel with the numbered section head and 01, 02 … question labels.
 * Renders nothing when there are no items.
 */
export default function CyberFaq({ id = "cv-faq", index, faq, aria }: { id?: string; index: number; faq: FaqContent; aria: string }) {
  if (!faq.items.length) return null;
  const ld = faqJsonLd({ items: faq.items, verified: !!faq.verified });
  return (
    <section className="cv-sec cv-faq-sec" id={id} data-nav="dark">
      <CyberSectionHead index={index} eyebrow={faq.eyebrow} title={faq.title} accent={faq.accent} lead={faq.lead} />
      <FaqList id={id} items={faq.items} aria={aria} prefix="cv-faq" numbered />
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />}
    </section>
  );
}
