/**
 * One shape for every service and pillar page. The 17 services store their content in three different ways
 * (hardware `page`, professional `blocks`/`deploy`, digital `blocks`/`deploy`); the new template reads only this view.
 * Nothing is invented here: every field is copied or re-ordered from the existing content, and a section
 * whose source data is missing is simply left out.
 */
import type { Locale } from "@/lib/i18n";
import type { Service, ServicePillar } from "@/lib/content/types";

export type ViewItem = { title?: string; text?: string };
export type FaqItem = { q: string; a: string };

export type ServiceView = {
  problems: ViewItem[];
  gets: ViewItem[];
  steps: { title: string; text: string }[];
  faq: FaqItem[];
  /** Whether the FAQ answers were approved (FAQPage JSON-LD is only written then) */
  faqVerified: boolean;
  relatedSlugs: string[];
};

const toFaq = (f?: { items: { question: string; answer: string }[]; verified: boolean }) => ({
  items: (f?.items ?? []).map((i) => ({ q: i.question, a: i.answer })),
  verified: !!f?.verified,
});

export function serviceView(service: Service, siblings: Service[], locale: Locale): ServiceView {
  const b = service.blocks;
  const p = service.page;
  // The extended layout data (`deploy`) is English only, like the old pages.
  const deploy = locale === "en" ? service.deploy : undefined;
  const faq = toFaq(deploy?.faq?.items?.length ? deploy.faq : service.faq);
  const others = siblings.filter((s) => s.slug !== service.slug).map((s) => s.slug);

  if (b?.kind === "hardware") {
    return {
      problems: (p?.challenges?.items ?? []).map((i) => ({ title: i.title })),
      gets: (p?.capabilities?.items ?? []).map((i) => ({ title: i.title, text: i.text })),
      steps: p?.process?.steps?.length ? p.process.steps.map((s) => ({ title: s.title, text: s.text })) : b.deliveryPath,
      faq: faq.items,
      faqVerified: faq.verified,
      relatedSlugs: p?.related?.slugs ?? others,
    };
  }
  if (b?.kind === "professional") {
    return {
      problems: b.challenge.map((text) => ({ text })),
      gets: deploy?.receive?.items?.length ? deploy.receive.items.map((i) => ({ title: i.title, text: i.text })) : b.deliverables.map((title) => ({ title })),
      steps: deploy?.steps?.items?.length ? deploy.steps.items : b.phases.map((ph) => ({ title: ph.title, text: ph.output })),
      faq: faq.items,
      faqVerified: faq.verified,
      relatedSlugs: deploy?.related?.slugs?.length ? deploy.related.slugs : b.relatedServices,
    };
  }
  if (b?.kind === "digital") {
    return {
      problems: b.useCases.map((u) => ({ title: u.title, text: u.story })),
      gets: b.capabilities.map((c) => ({ title: c.title, text: c.text })),
      steps: b.adoptionPath,
      faq: faq.items,
      faqVerified: faq.verified,
      relatedSlugs: others,
    };
  }
  return { problems: [], gets: [], steps: [], faq: faq.items, faqVerified: faq.verified, relatedSlugs: others };
}

export type PillarView = {
  process: { title: string; text: string }[];
  faq: FaqItem[];
  faqVerified: boolean;
};

export function pillarView(pillar: ServicePillar, locale: Locale): PillarView {
  const b = pillar.blocks;
  if (b?.kind === "hardware") return { process: b.path.steps, faq: [], faqVerified: false };
  if (b?.kind === "professional") {
    const f = toFaq(b.faq);
    return { process: b.engagement.phases.map((ph) => ({ title: ph.title, text: ph.oveeq.join(" ") })), faq: f.items, faqVerified: f.verified };
  }
  if (b?.kind === "digital") {
    const hub = locale === "en" ? b.hub : undefined;
    const f = toFaq(hub?.faq);
    return { process: hub?.board.steps.map((s) => ({ title: s.title, text: s.text })) ?? [], faq: f.items, faqVerified: f.verified };
  }
  return { process: [], faq: [], faqVerified: false };
}
