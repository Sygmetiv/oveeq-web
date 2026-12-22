import type { Vendor } from "@/lib/content/types";

/** FAQPage structured data as an escaped JSON string, or null until the client has approved the answers (`verified`). */
export function faqJsonLd(faq: Pick<NonNullable<Vendor["faq"]>, "items" | "verified">): string | null {
  if (!faq.verified) return null;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } })),
  }).replace(/</g, "\\u003c");
}
