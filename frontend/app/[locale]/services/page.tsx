import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import LegacyAnchorRedirect from "@/components/services/LegacyAnchorRedirect";
import Button from "@/components/ui/Button";
import Card, { CardLinks } from "@/components/ui/Card";
import ClosingCta from "@/components/ui/ClosingCta";
import Hero from "@/components/ui/Hero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { content } from "@/lib/content";
import { pillarPath, servicePath } from "@/lib/content/links";
import type { Locale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import { CONTACT } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("services", locale as Locale);
}

/** New draft copy: which pillar to start with */
const HOW_TO_CHOOSE = [
  { need: "You need equipment, specified and supplied", slug: "hardware-infrastructure" },
  { need: "You need people to plan, deploy or run your technology", slug: "professional-services" },
  { need: "You need software, platforms or cloud", slug: "digital-solutions" },
];

export default async function ServicesPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const l = (p: string) => `/${locale}${p}`;
  const pillars = await content.getPillars(locale);
  const perPillar = await Promise.all(pillars.map((p) => content.getServices(p.slug, locale)));
  const services = perPillar.flat();
  // #svc-* (old card ids) -> the service page
  const legacy = Object.fromEntries(services.map((s) => [s.legacyId, `/${locale}${servicePath(s)}`]));
  return (
    <PageShell page="services" locale={locale}>
      <Hero
        tone="dark"
        eyebrow="Our services"
        title="Three pillars."
        accent="One standard."
        lede="Every service we deliver is built around what your business actually needs, not a product catalogue pushed your way."
      />
      <LegacyAnchorRedirect map={legacy} />

      {pillars.map((p, i) => (
        <Section key={p.slug} tone={i % 2 === 0 ? "light" : "pale"} id={p.hubId}>
          <div className="ds-split ds-split--wide">
            <div>
              <p className="ds-eyebrow">{perPillar[i].length} services</p>
              <h2 className="ds-h2">
                <Link className="ds-card__title-link" href={l(pillarPath(p.slug))}>{p.name}</Link>
              </h2>
              <p className="ds-lede">{p.summary}</p>
              <CardLinks links={perPillar[i].map((s) => ({ href: l(servicePath(s)), label: s.name }))} />
              <div className="ds-actions">
                <Button href={l(pillarPath(p.slug))} variant="secondary">Explore {p.name}</Button>
              </div>
            </div>
            <figure className="ds-split__media">
              <img src={p.image.src} alt={p.image.alt} width={800} height={500} loading="lazy" decoding="async" />
            </figure>
          </div>
        </Section>
      ))}

      <Section tone="light" id="how-to-choose">
        <SectionHeading eyebrow="Not sure where to start?" title="How to" accent="choose." />
        <div className="ds-grid ds-grid--3">
          {HOW_TO_CHOOSE.map((h) => {
            const p = pillars.find((x) => x.slug === h.slug);
            return p ? (
              <Card key={h.slug} title={h.need} href={l(pillarPath(p.slug))}>
                <span className="ds-card__more">{p.name} →</span>
              </Card>
            ) : null;
          })}
        </div>
      </Section>

      <ClosingCta title="Not sure which service" accent="fits?" text="Tell us about your business and we will point you to the right starting point.">
        <Button href={l("/contact")} variant="primary">Talk to our team</Button>
        <Button href={CONTACT.phoneHref} variant="on-dark">{CONTACT.phoneLabel}</Button>
        <Button href={CONTACT.whatsappHref} variant="on-dark" target="_blank" rel="noopener noreferrer">WhatsApp</Button>
      </ClosingCta>
    </PageShell>
  );
}
