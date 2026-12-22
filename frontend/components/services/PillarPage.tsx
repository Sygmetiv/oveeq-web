import Link from "next/link";
import ServiceArt from "@/components/services/ServiceArt";
import { getDictionary } from "@/lib/content/dictionary";
import { quoteHref, servicePath } from "@/lib/content/links";
import type { Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { pillarStyle } from "./shared/pillarStyle";
import HardwarePillar from "./hardware/HardwarePillar";
import ProPillar from "./professional/ProPillar";
import DgPillar from "./digital/DgPillar";
import ServiceHero from "./shared/ServiceHero";
import { SvCta, SvHead, TEMPLATE_CLASS } from "./shared/Shell";

/**
 * Pillar page (category template). Dispatches on the pillar's template so each design language gets its own root class and shell.
 * Fallback body (hero + a plain service index + the closing call to action) for a pillar without template blocks; every current pillar has them.
 */
export default async function PillarPage({ locale, pillar, services }: { locale: Locale; pillar: ServicePillar; services: Service[] }) {
  const t = getDictionary(locale).services;
  const tpl = pillar.template;
  const built = pillar.blocks?.kind === tpl;
  return (
    <div className={`sv ${TEMPLATE_CLASS[tpl]} sv-light`} style={pillarStyle(pillar)} data-nav="light">
      {built && tpl === "hardware" ? (
        <HardwarePillar locale={locale} pillar={pillar} services={services} />
      ) : built && tpl === "digital" ? (
        <DgPillar locale={locale} pillar={pillar} services={services} />
      ) : built && tpl === "professional" ? (
        <ProPillar locale={locale} pillar={pillar} services={services} />
      ) : (
      <>
      <ServiceHero
        template={tpl}
        hero={pillar.hero}
        art={pillar.art}
        primary={{ href: quoteHref(locale, pillar.name), label: pillar.hubCta }}
        secondary={{ href: "#services", label: t.hero.viewServices }}
      />
      <section className="sv-section" id="services">
        <div className="sv-wrap">
          <SvHead label={t.sections.services} title={pillar.name} paragraph={pillar.summary} />
          <ul className="sv-index">
            {services.map((s, i) => (
              <li key={s.slug}>
                <Link href={`/${locale}${servicePath(s)}`} className="sv-index-row">
                  <span className="sv-index-num">{String(i + 1).padStart(2, "0")}</span>
                  <ServiceArt name={s.art} className="sv-index-art" />
                  <span className="sv-index-text">
                    <span className="sv-index-name">{s.name}</span>
                    <span className="sv-index-desc">{s.summary}</span>
                  </span>
                  <span className="sv-index-go">{t.view}<span aria-hidden="true"> →</span></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="sv-placeholder-note">{t.placeholder}</p>
        </div>
      </section>
      <SvCta template={tpl} locale={locale} cta={pillar.cta} topic={pillar.name} />
      </>
      )}
    </div>
  );
}
