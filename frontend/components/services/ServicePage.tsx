import { getDictionary, format } from "@/lib/content/dictionary";
import { pillarPath, quoteHref } from "@/lib/content/links";
import type { Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { pillarStyle } from "./shared/pillarStyle";
import HardwareService from "./hardware/HardwareService";
import ProService from "./professional/ProService";
import DgService from "./digital/DgService";
import ServiceHero from "./shared/ServiceHero";
import { ServicePager, SvCta, SvHead, TEMPLATE_CLASS } from "./shared/Shell";

/**
 * Service page (sub-category template). Each service uses the template of its pillar.
 * PHASE 1: hero + the original card text + pager + call to action. Phases 2 to 4 replace the body of each template
 * (spec sheet, playbook, use cases and architecture) with the service's own blocks.
 */
export default async function ServicePage({ locale, pillar, service, siblings }: { locale: Locale; pillar: ServicePillar; service: Service; siblings: Service[] }) {
  const t = getDictionary(locale).services;
  const tpl = pillar.template;
  const light = tpl !== "digital";
  const built = service.blocks?.kind === tpl;
  return (
    <div className={`sv ${TEMPLATE_CLASS[tpl]} ${light ? "sv-light" : "sv-dark"} sv-service`} style={pillarStyle(pillar)} data-nav={light ? "light" : "dark"}>
      {built && tpl === "hardware" ? (
        <HardwareService locale={locale} pillar={pillar} service={service} siblings={siblings} />
      ) : built && tpl === "digital" ? (
        <DgService locale={locale} pillar={pillar} service={service} siblings={siblings} />
      ) : built && tpl === "professional" ? (
        <ProService locale={locale} pillar={pillar} service={service} siblings={siblings} />
      ) : (
      <>
      <ServiceHero
        template={tpl}
        hero={service.hero}
        art={service.art}
        primary={{ href: quoteHref(locale, service.name), label: service.cta.button }}
        secondary={{ href: `/${locale}${pillarPath(pillar.slug)}`, label: format(t.hero.allOf, { pillar: pillar.name }) }}
      />
      <section className="sv-section">
        <div className="sv-wrap">
          <SvHead template={tpl} locale={locale} label={pillar.name} title={service.name} paragraph={service.summary} index={1} total={1} />
          <p className="sv-placeholder-note">{t.placeholder}</p>
        </div>
      </section>
      <ServicePager template={tpl} locale={locale} pillarName={pillar.name} pillarHref={pillarPath(pillar.slug)} list={siblings} current={service.slug} />
      <SvCta template={tpl} locale={locale} cta={service.cta} topic={service.name} />
      </>
      )}
    </div>
  );
}
