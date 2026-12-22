import { getDictionary } from "@/lib/content/dictionary";
import { pillarPath, quoteHref } from "@/lib/content/links";
import type { Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { pillarStyle } from "./shared/pillarStyle";
import HardwareService from "./hardware/HardwareService";
import ProService from "./professional/ProService";
import ItDeploymentPage from "./deployment/ItDeploymentPage";
import DgService from "./digital/DgService";
import DsService from "./ds/DsService";
import ServiceHero from "./shared/ServiceHero";
import { ServicePager, SvCta, SvHead, TEMPLATE_CLASS } from "./shared/Shell";

/**
 * Service page (sub-category template). Each service uses the template of its pillar.
 * Fallback body (hero + the summary + pager + call to action) for a service without template blocks; every current service has them.
 */
export default async function ServicePage({ locale, pillar, service, siblings }: { locale: Locale; pillar: ServicePillar; service: Service; siblings: Service[] }) {
  const t = getDictionary(locale).services;
  const tpl = pillar.template;
  const built = service.blocks?.kind === tpl;
  return (
    <div className={`sv ${TEMPLATE_CLASS[tpl]} sv-light sv-service`} style={pillarStyle(pillar)} data-nav="light">
      {built && tpl === "hardware" ? (
        <HardwareService locale={locale} pillar={pillar} service={service} siblings={siblings} />
      ) : built && tpl === "digital" && service.deploy && service.ds && locale === "en" ? (
        <DsService locale={locale} pillar={pillar} service={service} siblings={siblings} />
      ) : built && tpl === "digital" ? (
        <DgService locale={locale} pillar={pillar} service={service} siblings={siblings} />
      ) : built && tpl === "professional" && service.deploy && locale === "en" ? (
        <ItDeploymentPage locale={locale} pillar={pillar} service={service} siblings={siblings} />
      ) : built && tpl === "professional" ? (
        <ProService locale={locale} pillar={pillar} service={service} siblings={siblings} />
      ) : (
      <>
      <ServiceHero
        template={tpl}
        hero={service.hero}
        art={service.art}
        primary={{ href: quoteHref(locale, service.name), label: service.cta.button }}
        back={{ href: `/${locale}${pillarPath(pillar.slug)}`, label: pillar.name }}
      />
      <section className="sv-section">
        <div className="sv-wrap">
          <SvHead label={pillar.name} title={service.name} paragraph={service.summary} />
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
