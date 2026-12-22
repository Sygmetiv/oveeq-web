import { getDictionary } from "@/lib/content/dictionary";
import type { Faq as FaqData } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";

/**
 * FAQ as native <details> (works without JavaScript and is indexable). `prefix` picks the template's class set (hw, pro, dg).
 * FAQPage structured data is written only when the client has approved the answers (`faq.verified`).
 */
export default function Faq({ prefix, id, faq, locale, collapsed = false }: { prefix: string; id: string; faq: FaqData; locale: Locale; collapsed?: boolean }) {
  const t = getDictionary(locale).services;
  const ld = faq.verified
    ? JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.items.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } })),
      }).replace(/</g, "\\u003c")
    : null;
  return (
    <div className={`sv-faq ${prefix}-faq`} role="group" aria-label={t.faqAria}>
      {faq.items.map((q, i) => (
        <details className={`sv-q ${prefix}-q`} name={`${id}-q`} open={!collapsed && i === 0} key={q.question}>
          <summary className={`sv-q-sum ${prefix}-q-sum`}>
            <span>{q.question}</span>
            <span className="sv-q-icon" aria-hidden="true" />
          </summary>
          <p className="sv-q-a">{q.answer}</p>
        </details>
      ))}
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />}
    </div>
  );
}
