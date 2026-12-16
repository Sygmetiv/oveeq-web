import PillCta from "@/components/technology/shared/PillCta";
import { getDictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { ProfessionalPillarBlocks, Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import ArrangementCards from "../journey/ArrangementCards";
import ProHubPage from "./hub/ProHubPage";
import JourneyThread from "../journey/JourneyThread";
import PhaseTrack from "../journey/PhaseTrack";
import ServiceJourneyCard from "../journey/ServiceJourneyCard";
import Faq from "../shared/Faq";
import ServiceHero from "../shared/ServiceHero";
import { SvHead } from "../shared/Shell";

/**
 * Professional Services category page, "the connected journey": a dark hero, then one luminous thread that runs through the page.
 * hero → the six services as stops on the thread (light band) → the four engagement stages (dark band) → three arrangements (light band)
 * → FAQ → closing banner where the thread ends in a glowing node. All text comes from the pillar object and the services; UI labels from the dictionary.
 */
export default async function ProPillar({ locale, pillar, services }: { locale: Locale; pillar: ServicePillar; services: Service[] }) {
  const b = pillar.blocks as ProfessionalPillarBlocks;
  if (b.hub && locale === "en") return <ProHubPage locale={locale} pillar={pillar} services={services} />;
  const dict = getDictionary(locale).services;
  const t = dict.pro;
  const nav = { prev: dict.sec.carouselPrev, next: dict.sec.carouselNext };
  return (
    <div className="jr">
      <ServiceHero
        template="professional"
        tone="dark"
        hero={pillar.hero}
        art={pillar.art}
        primary={{ href: quoteHref(locale, pillar.name), label: pillar.hubCta }}
        secondary={{ href: "#lineup", label: dict.hero.viewServices }}
      />
      <section className="sv-section pro-sec jr-band jr-services jr-host" id="lineup" aria-labelledby="pro-lineup-title" data-nav="light">
        <div className="sv-wrap">
          <SvHead center label={b.lineup.label} title={b.lineup.title} paragraph={b.lineup.paragraph} id="pro-lineup-title" />
          <ol className="jr-path" aria-label={t.lineupAria}>
            <JourneyThread />
            {services.map((s, i) => <ServiceJourneyCard key={s.slug} locale={locale} service={s} n={i + 1} viewLabel={t.viewService} />)}
          </ol>
        </div>
      </section>
      <section className="sv-section pro-sec jr-band jr-dark jr-phases" id="engagement" aria-labelledby="pro-eng-title" data-nav="dark">
        <div className="sv-wrap">
          <SvHead dark label={b.engagement.label} title={b.engagement.title} paragraph={b.engagement.paragraph} id="pro-eng-title" />
          <PhaseTrack phases={b.engagement.phases} labels={t.lane} ariaLabel={t.lane.aria} nav={nav} />
        </div>
      </section>
      <section className="sv-section pro-sec jr-band jr-models-band" id="models" aria-labelledby="pro-models-title" data-nav="light">
        <div className="sv-wrap">
          <SvHead center label={b.engagementModels.label} title={b.engagementModels.title} paragraph={b.engagementModels.paragraph} id="pro-models-title" />
          <ArrangementCards models={b.engagementModels.models} talk={t.talk} href={quoteHref(locale, pillar.name)} ariaLabel={t.modelsAria} nav={nav} />
        </div>
      </section>
      <section className="sv-section pro-sec jr-band jr-faq" id="faq" aria-labelledby="pro-faq-title" data-nav="light">
        <div className="sv-wrap">
          <SvHead label={t.faq.label} title={t.faq.title} paragraph={t.faq.lead} id="pro-faq-title" />
          {/* TODO(client): approve every answer, then set blocks.faq.verified in content/services/pillars.ts */}
          <Faq prefix="pro" id="pro-faq" faq={b.faq} locale={locale} collapsed />
        </div>
      </section>
      <PillCta href={quoteHref(locale, pillar.name)} tag={pillar.cta.tag} title={pillar.cta.title} button={pillar.cta.button} />
    </div>
  );
}
