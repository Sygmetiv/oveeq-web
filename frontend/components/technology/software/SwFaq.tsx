import type { Dictionary } from "@/lib/content/dictionary";
import type { Vendor } from "@/lib/content/types";
import SwSectionHead from "./SwSectionHead";

/**
 * Section 6: FAQ as native <details> (works without JavaScript, exclusive by `name`, first item open).
 * FAQPage structured data is written only when the client has approved the answers (`faq.verified`).
 */
export default function SwFaq({ id, faq, dict }: { id: string; faq: NonNullable<Vendor["faq"]>; dict: Dictionary }) {
  const ld = faq.verified
    ? JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.items.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } })),
      }).replace(/</g, "\\u003c")
    : null;
  return (
    <section className="sw-sec sw-sec-tint" id={id} data-nav="light">
      <SwSectionHead icon="communication" eyebrow={faq.eyebrow} title={faq.headline} accent={faq.highlight} lead={faq.paragraph} />
      <div className="sw-faq" role="group" aria-label={dict.software.faq.aria}>
        {faq.items.map((q, i) => (
          <details className="sw-q" name={`${id}-q`} open={i === 0} key={q.question}>
            <summary className="sw-q-sum">
              <span>{q.question}</span>
              <span className="sw-q-icon" aria-hidden="true" />
            </summary>
            <p className="sw-q-a">{q.answer}</p>
          </details>
        ))}
      </div>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />}
    </section>
  );
}
