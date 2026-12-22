import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ClosingCta from "@/components/ui/ClosingCta";
import Faq from "@/components/ui/Faq";
import Hero from "@/components/ui/Hero";
import LogoTile from "@/components/ui/LogoTile";
import ProcessSteps from "@/components/ui/ProcessSteps";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import JsonLd from "@/components/common/JsonLd";
import { quoteHref, servicePath } from "@/lib/content/links";
import type { Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { pillarView } from "@/lib/service-view";
import { CONTACT } from "@/lib/site";
import { vendorPath } from "@/lib/technology";
import type { VendorIndex } from "./ServiceTemplate";

/**
 * The one pillar page. Order: hero > services > process > technology > faq > closing
 * (process, technology and faq are left out when the pillar has no such content).
 */
export default function PillarTemplate({
  locale,
  pillar,
  services,
  vendors,
  serviceVendors,
}: {
  locale: Locale;
  pillar: ServicePillar;
  services: Service[];
  vendors: VendorIndex;
  /** Used when the pillar lists no technology of its own: the brands of its own services */
  serviceVendors: string[];
}) {
  const l = (p: string) => `/${locale}${p}`;
  const v = pillarView(pillar, locale);
  const h = pillar.hero.headline;
  const brandSlugs = (pillar.relatedVendors.length ? pillar.relatedVendors : serviceVendors).filter((s) => vendors[s]);
  const faqLd = v.faqVerified && v.faq.length
    ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: v.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }]
    : null;
  return (
    <>
      {faqLd && <JsonLd data={faqLd} />}
      <Hero
        tone="dark"
        eyebrow={pillar.hero.eyebrow}
        title={h.before ?? ""}
        accent={h.highlight}
        after={h.after}
        lede={pillar.hero.paragraph}
        actions={
          <>
            <Button href={quoteHref(locale, pillar.name)} variant="primary">{pillar.hubCta}</Button>
            <Button href="#services" variant="on-dark">View the services</Button>
          </>
        }
        crumb={{ href: l("/services"), label: "All services" }}
      />

      <Section tone="light" id="services">
        <SectionHeading eyebrow="Services" title={pillar.name} lede={pillar.summary} />
        <div className="ds-grid ds-grid--3">
          {services.map((s) => (
            <Card key={s.slug} title={s.name} href={l(servicePath(s))}>
              <p>{s.summary}</p>
              <span className="ds-card__more">View service →</span>
            </Card>
          ))}
        </div>
      </Section>

      {v.process.length > 0 && (
        <Section tone="pale" id="process">
          <SectionHeading eyebrow="Process" title="How we" accent="work." />
          <ProcessSteps steps={v.process} />
        </Section>
      )}

      {brandSlugs.length > 0 && (
        <Section tone="light" id="technology">
          <SectionHeading eyebrow="Technology" title="Technology we" accent="work with." />
          <div className="ds-logo-grid">
            {brandSlugs.map((s) => (
              <LogoTile key={s} name={vendors[s].name} logo={vendors[s].logo} href={l(vendorPath({ category: vendors[s].category, slug: s }))} />
            ))}
          </div>
        </Section>
      )}

      {v.faq.length > 0 && (
        <Section tone="pale" id="faq">
          <SectionHeading eyebrow="Questions" title="Frequently asked" accent="questions." center />
          <Faq items={v.faq} />
        </Section>
      )}

      <ClosingCta title={pillar.cta.title} text={pillar.cta.tag}>
        <Button href={quoteHref(locale, pillar.name)} variant="primary">{pillar.cta.button}</Button>
        <Button href={CONTACT.phoneHref} variant="on-dark">{CONTACT.phoneLabel}</Button>
        <Button href={CONTACT.whatsappHref} variant="on-dark" target="_blank" rel="noopener noreferrer">WhatsApp</Button>
      </ClosingCta>
    </>
  );
}
