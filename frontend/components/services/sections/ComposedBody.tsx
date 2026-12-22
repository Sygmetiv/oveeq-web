import { Fragment, type ReactNode } from "react";
import { content } from "@/lib/content";
import { quoteHref } from "@/lib/content/links";
import { getDictionary } from "@/lib/content/dictionary";
import type { Service, ServicePillar, ServiceTemplate, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import ServiceHero from "../shared/ServiceHero";
import { ServicePager } from "../shared/Shell";
import { getVendorTiles } from "../shared/vendors";
import ApproachPills from "./ApproachPills";
import BenefitCards from "./BenefitCards";
import BrandStrip from "./BrandStrip";
import CapabilityCards from "./CapabilityCards";
import ChallengeChips from "./ChallengeChips";
import RelatedServices from "./RelatedServices";
import ServiceCtaBanner from "./ServiceCtaBanner";
import ServiceFaq from "./ServiceFaq";
import ContinuityCards from "./ContinuityCards";
import ProjectsStrip from "./ProjectsStrip";
import ServiceOverview from "./ServiceOverview";
import SupplyPanels from "./SupplyPanels";
import type { SectionTone } from "./Section";
import ProcessSteps from "./ProcessSteps";
import { pillarPath } from "@/lib/content/links";

/** Everything a section needs to render itself. */
type Ctx = { locale: Locale; service: Service; vendors: VendorSummary[]; related: Service[] };
export type SectionKey = "overview" | "challenges" | "approach" | "continuity" | "supply" | "capabilities" | "benefits" | "brands" | "process" | "related" | "projects" | "faq" | "cta";

/** One renderer per section. Each returns null when its data is missing, so a service only shows what it has. `tone` is chosen by the template's section list. */
const SECTIONS: Record<SectionKey, (c: Ctx, tone: SectionTone) => ReactNode> = {
  overview: ({ service, locale }, tone) => service.page?.overview && <ServiceOverview data={service.page.overview} locale={locale} topic={service.name} tone={tone} />,
  challenges: ({ service, locale }, tone) => service.page?.challenges && <ChallengeChips data={service.page.challenges} locale={locale} tone={tone} />,
  approach: ({ service, locale }, tone) => service.page?.approach && <ApproachPills data={service.page.approach} locale={locale} tone={tone} />,
  continuity: ({ service, locale }, tone) => service.page?.continuity && <ContinuityCards data={service.page.continuity} locale={locale} tone={tone} />,
  supply: ({ service, locale }, tone) => service.page?.supply && <SupplyPanels data={service.page.supply} locale={locale} tone={tone} />,
  capabilities: ({ service, locale }, tone) => service.page?.capabilities && <CapabilityCards data={service.page.capabilities} locale={locale} tone={tone} />,
  benefits: ({ service, locale }, tone) => service.page?.benefits && <BenefitCards data={service.page.benefits} locale={locale} topic={service.name} tone={tone} />,
  brands: ({ service, locale, vendors }, tone) => service.page?.brands && <BrandStrip head={service.page.brands} vendors={vendors} locale={locale} tone={tone} />,
  process: ({ service, locale }, tone) => {
    const steps = service.page?.process?.steps ?? (service.blocks?.kind === "hardware" ? service.blocks.deliveryPath : undefined);
    return service.page?.process && steps && <ProcessSteps head={service.page.process} steps={steps} locale={locale} tone={tone} />;
  },
  related: ({ service, locale, related }, tone) => service.page?.related && <RelatedServices head={service.page.related} services={related} locale={locale} tone={tone} />,
  // TODO(client): real project examples. The strip stays hidden while service.page.projects has no items.
  projects: ({ service }, tone) => service.page?.projects?.items.length ? <ProjectsStrip data={service.page.projects} tone={tone} /> : null,
  faq: ({ service, locale }, tone) => service.page?.faq && service.faq && <ServiceFaq head={service.page.faq} faq={service.faq} locale={locale} tone={tone} />,
  cta: ({ service, locale }) => service.page?.contact && <ServiceCtaBanner cta={service.cta} labels={service.page.contact} locale={locale} topic={service.name} />,
};

/** Section order and tone per template: light and dark bands alternate. A template can reorder, skip or re-tone sections here without new components. */
export const SECTION_ORDER: Record<ServiceTemplate, [SectionKey, SectionTone][]> = {
  hardware: [["overview", "light"], ["challenges", "tint"], ["continuity", "light"], ["supply", "dark"], ["capabilities", "light"], ["benefits", "light"], ["brands", "tint"], ["process", "dark"], ["related", "light"], ["projects", "tint"], ["faq", "tint"], ["cta", "dark"]],
  professional: [["overview", "light"], ["challenges", "tint"], ["approach", "light"], ["benefits", "tint"], ["related", "light"], ["faq", "tint"], ["cta", "dark"]],
  digital: [["overview", "light"], ["challenges", "tint"], ["capabilities", "light"], ["benefits", "tint"], ["brands", "light"], ["related", "tint"], ["faq", "light"], ["cta", "dark"]],
};

/** Looks the related services up across all pillars (they can belong to another pillar). */
async function loadRelated(slugs: string[], locale: Locale): Promise<Service[]> {
  const pillars = await content.getPillars(locale);
  const all = (await Promise.all(pillars.map((p) => content.getServices(p.slug, locale)))).flat();
  return slugs.map((s) => all.find((x) => x.slug === s)).filter((x): x is Service => Boolean(x));
}

/** The composed service page: hero, the template's sections in order, then the previous / next pager. */
export default async function ComposedBody({ locale, pillar, service, siblings }: { locale: Locale; pillar: ServicePillar; service: Service; siblings: Service[] }) {
  const t = getDictionary(locale).services;
  const [vendors, related] = await Promise.all([getVendorTiles(service.relatedVendors, locale), loadRelated(service.page?.related?.slugs ?? [], locale)]);
  const ctx: Ctx = { locale, service, vendors, related };
  // Hardware pages: two neighbouring bands of the same tone (e.g. services then benefits) alternate light and tint
  const sections: [SectionKey, ReactNode][] = [];
  let prevTone: SectionTone | undefined;
  for (const [k, planned] of SECTION_ORDER[pillar.template]) {
    const tone: SectionTone = pillar.template === "hardware" && planned === prevTone && planned !== "dark" ? (planned === "light" ? "tint" : "light") : planned;
    const node = SECTIONS[k](ctx, tone);
    if (node) { sections.push([k, node]); prevTone = tone; }
  }
  return (
    <>
      <ServiceHero
        template={pillar.template}
        hero={service.hero}
        art={service.heroArt ?? service.art}
        chipsAria={t.sec.chipsAria}
        primary={{ href: quoteHref(locale, service.name), label: service.cta.button }}
        back={{ href: `/${locale}${pillarPath(pillar.slug)}`, label: pillar.name }}
      />
      {sections.map(([k, node]) => <Fragment key={k}>{node}</Fragment>)}
      <ServicePager template={pillar.template} locale={locale} pillarName={pillar.name} pillarHref={pillarPath(pillar.slug)} list={siblings} current={service.slug} />
    </>
  );
}
