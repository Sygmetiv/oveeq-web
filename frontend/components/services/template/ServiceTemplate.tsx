import JsonLd from "@/components/common/JsonLd";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ClosingCta from "@/components/ui/ClosingCta";
import Faq from "@/components/ui/Faq";
import Hero from "@/components/ui/Hero";
import InPageMenu from "@/components/ui/InPageMenu";
import LogoTile from "@/components/ui/LogoTile";
import MoreList from "@/components/ui/MoreList";
import ProcessSteps from "@/components/ui/ProcessSteps";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { pillarPath, quoteHref, servicePath } from "@/lib/content/links";
import type { Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { serviceView } from "@/lib/service-view";
import { CONTACT } from "@/lib/site";
import { vendorPath } from "@/lib/technology";

export type VendorIndex = Record<string, { name: string; logo: string; category: "infrastructure" | "cybersecurity" | "software" }>;

/**
 * The one service page. Section order (the same on all 17 pages; a section is left out only when its data is missing):
 * hero > problems > what-you-get > process > brands > faq > related > closing.
 * Source data differs per pillar and is mapped by lib/service-view.ts.
 */
export default function ServiceTemplate({
  locale,
  pillar,
  service,
  siblings,
  allServices,
  vendors,
}: {
  locale: Locale;
  pillar: ServicePillar;
  service: Service;
  siblings: Service[];
  allServices: Service[];
  vendors: VendorIndex;
}) {
  const l = (p: string) => `/${locale}${p}`;
  const v = serviceView(service, siblings, locale);
  const h = service.hero.headline;
  const brandList = service.relatedVendors.filter((s) => vendors[s]);
  const related = v.relatedSlugs.map((slug) => allServices.find((s) => s.slug === slug)).filter((s): s is Service => !!s);
  const hasProblems = v.problems.length > 0;
  const proseProblems = hasProblems && v.problems.every((p) => !p.title);

  const menu = [
    hasProblems && { id: "problems", label: "Problems we solve" },
    v.gets.length > 0 && { id: "what-you-get", label: "What you get" },
    v.steps.length > 0 && { id: "process", label: "How it works" },
    brandList.length > 0 && { id: "brands", label: "Technology" },
    v.faq.length > 0 && { id: "faq", label: "Questions" },
    related.length > 0 && { id: "related", label: "Related services" },
  ].filter(Boolean) as { id: string; label: string }[];

  const faqLd = v.faqVerified && v.faq.length
    ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: v.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }]
    : null;

  return (
    <>
      {faqLd && <JsonLd data={faqLd} />}
      <Hero
        tone="dark"
        id="top"
        eyebrow={service.hero.eyebrow === pillar.name ? undefined : service.hero.eyebrow}
        title={h.before ?? ""}
        accent={h.highlight}
        after={h.after}
        lede={service.hero.paragraph}
        actions={
          <>
            <Button href={quoteHref(locale, service.name)} variant="primary">{service.cta.button}</Button>
            <Button href={CONTACT.phoneHref} variant="on-dark">{CONTACT.phoneLabel}</Button>
          </>
        }
        crumb={{ href: l(pillarPath(pillar.slug)), label: pillar.name }}
      />
      <InPageMenu items={menu} />

      {hasProblems && (
        <Section tone="light" id="problems">
          <SectionHeading eyebrow={service.name} title="Problems" accent="we solve." />
          {proseProblems ? (
            <div className="ds-prose">{v.problems.map((p, i) => <p key={i}>{p.text}</p>)}</div>
          ) : (
            <MoreList
              items={v.problems.map((p, i) => (
                <Card key={i} title={p.title}>{p.text && <p>{p.text}</p>}</Card>
              ))}
            />
          )}
        </Section>
      )}

      {v.gets.length > 0 && (
        <Section tone="pale" id="what-you-get">
          <SectionHeading eyebrow={service.name} title="What" accent="you get." />
          <MoreList
            items={v.gets.map((g, i) => (
              <Card key={i} title={g.title}>{g.text && <p>{g.text}</p>}</Card>
            ))}
          />
        </Section>
      )}

      {v.steps.length > 0 && (
        <Section tone="light" id="process">
          <SectionHeading eyebrow="Process" title="How it" accent="works." />
          <ProcessSteps steps={v.steps.map((s) => ({ title: s.title, text: s.text }))} />
        </Section>
      )}

      {brandList.length > 0 && (
        <Section tone="pale" id="brands">
          <SectionHeading eyebrow="Technology" title="Brands we use" accent="for this." />
          <div className="ds-logo-grid">
            {brandList.map((s) => (
              <LogoTile key={s} name={vendors[s].name} logo={vendors[s].logo} href={l(vendorPath({ category: vendors[s].category, slug: s }))} />
            ))}
          </div>
        </Section>
      )}

      {v.faq.length > 0 && (
        <Section tone="light" id="faq">
          <SectionHeading eyebrow="Questions" title="Frequently asked" accent="questions." center />
          <Faq items={v.faq} />
        </Section>
      )}

      {related.length > 0 && (
        <Section tone="pale" id="related">
          <SectionHeading eyebrow="Keep exploring" title="Related" accent="services." />
          <MoreList
            limit={3}
            className="ds-grid ds-grid--3"
            items={related.map((s) => (
              <Card key={s.slug} title={s.name} href={l(servicePath(s))}>
                <p>{s.summary}</p>
                <span className="ds-card__more">View service →</span>
              </Card>
            ))}
          />
        </Section>
      )}

      <ClosingCta title={service.cta.title} text={service.cta.tag}>
        <Button href={quoteHref(locale, service.name)} variant="primary">{service.cta.button}</Button>
        <Button href={CONTACT.phoneHref} variant="on-dark">{CONTACT.phoneLabel}</Button>
        <Button href={CONTACT.whatsappHref} variant="on-dark" target="_blank" rel="noopener noreferrer">WhatsApp</Button>
      </ClosingCta>
    </>
  );
}
