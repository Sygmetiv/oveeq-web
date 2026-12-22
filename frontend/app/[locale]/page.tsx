import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import { HOME_FAQ, HOME_STEPS } from "@/components/home/content";
import Button from "@/components/ui/Button";
import Card, { CardLinks } from "@/components/ui/Card";
import ClosingCta from "@/components/ui/ClosingCta";
import Faq from "@/components/ui/Faq";
import Hero from "@/components/ui/Hero";
import ProcessSteps from "@/components/ui/ProcessSteps";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { content } from "@/lib/content";
import { pillarPath, servicePath } from "@/lib/content/links";
import type { CategorySlug } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { PAGE_JSON_LD } from "@/lib/jsonld";
import { generatePageMetadata } from "@/lib/metadata";
import { CONTACT } from "@/lib/site";
import { categoryPath, vendorPath } from "@/lib/technology";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("home", locale as Locale);
}

const CATEGORIES: CategorySlug[] = ["infrastructure", "cybersecurity", "software"];

export default async function HomePage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const l = (path: string) => `/${locale}${path}`;

  const [categories, pillars, vendorsByCategory] = await Promise.all([
    content.getCategories(locale),
    content.getPillars(locale),
    Promise.all(CATEGORIES.map((c) => content.getVendors(c, locale))),
  ]);
  const pillarServices = await Promise.all(pillars.map((p) => content.getServices(p.slug, locale)));
  // Every number on this page is counted from the content, never typed in.
  const vendorCount = vendorsByCategory.reduce((n, v) => n + v.length, 0);
  const serviceCount = pillarServices.reduce((n, s) => n + s.length, 0);

  // The FAQPage structured data is built from the same list as the visible FAQ.
  const jsonLd = PAGE_JSON_LD.home.map((o) =>
    (o as { "@type"?: string })["@type"] === "FAQPage"
      ? {
          ...o,
          mainEntity: HOME_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }
      : o,
  );

  return (
    <PageShell page="home" locale={locale} jsonLd={jsonLd}>
      <Hero
        tone="dark"
        id="home"
        eyebrow="OVEEQ Technologies · Riyadh, Saudi Arabia"
        title="Enterprise Technology."
        accent="Precisely Engineered for Saudi Arabia."
        lede="Technology, infrastructure, and expertise, built for your business, not off the shelf."
        actions={
          <>
            <Button href={l("/contact")} variant="primary">Get in touch</Button>
            <Button href={l("/services")} variant="on-dark">View services</Button>
          </>
        }
        media={
          <img
            src="/assets/images/hero-tech-visual.jpg"
            width={1600}
            height={1421}
            alt="Human hand reaching toward a robotic hand with a glowing digital connection between them, representing OVEEQ's blend of human expertise and advanced technology"
            fetchPriority="high"
          />
        }
      />

      <Section tone="light" label="Technology brands">
        <SectionHeading eyebrow="Technology we work with" title="Leading platforms," accent="chosen on merit." />
        <div className="ds-strip">
          {categories.map((c, i) => (
            <ul className="ds-strip__row" key={c.slug} aria-label={c.name}>
              {vendorsByCategory[i].map((v) => (
                <li key={v.slug}>
                  <Link className="ds-strip__logo" href={l(vendorPath({ category: v.category, slug: v.slug }))} aria-label={v.name}>
                    <img src={v.logo.src} alt="" height={32} loading="lazy" decoding="async" />
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </Section>

      <Section tone="pale" id="services">
        <SectionHeading
          eyebrow="What we do"
          title="Three pillars."
          accent="One standard."
          lede="Three areas of deep expertise, one uncompromising commitment to performance."
        />
        <div className="ds-grid ds-grid--3">
          {pillars.map((p, i) => (
            <Card key={p.slug}>
              <div className="ds-card__media">
                <img src={p.image.src} alt="" width={800} height={400} loading="lazy" decoding="async" />
              </div>
              <h3 className="ds-h3">
                <Link className="ds-card__title-link" href={l(pillarPath(p.slug))}>{p.name}</Link>
              </h3>
              <p>{p.summary}</p>
              <CardLinks
                links={pillarServices[i].map((s) => ({ href: l(servicePath({ pillarSlug: s.pillarSlug, slug: s.slug })), label: s.name }))}
              />
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="light">
        <SectionHeading eyebrow="Technology" title="Infrastructure, security" accent="and software." />
        <div className="ds-grid ds-grid--3">
          {categories.map((c) => (
            <Card key={c.slug} title={c.name} href={l(categoryPath(c.slug))}>
              <p>{c.hero.sub}</p>
              <span className="ds-card__more">Explore {c.name} →</span>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <div className="ds-why">
          <figure className="ds-why__photo">
            <img
              src="/assets/images/partners-our-commitment.jpg"
              width={1600}
              height={900}
              alt="Two business people shaking hands in front of a glowing global network graphic"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div>
            <SectionHeading eyebrow="Why OVEEQ" title="Built different." accent="On purpose." />
            <p>
              A Saudi technology company built on one conviction: businesses deserve a partner genuinely on their side,
              vendor-independent and aligned with Saudi Vision 2030.
            </p>
            <p>
              We are not contracted to push any single brand. Every recommendation is built around what is right for your
              business, not what earns us a better margin.
            </p>
            <dl className="ds-numbers">
              <div><dt>Technology brands</dt><dd>{vendorCount}</dd></div>
              <div><dt>Service pillars</dt><dd>{pillars.length}</dd></div>
              <div><dt>Services</dt><dd>{serviceCount}</dd></div>
            </dl>
          </div>
        </div>
      </Section>

      <Section tone="light" id="how-we-work">
        <SectionHeading eyebrow="How we work" title="From first conversation" accent="to ongoing support." />
        <ProcessSteps steps={HOME_STEPS} />
      </Section>

      <Section tone="pale" id="faq">
        <SectionHeading eyebrow="Common questions" title="Frequently asked" accent="questions." center />
        <Faq items={HOME_FAQ} />
      </Section>

      <ClosingCta
        title="Ready to build something"
        accent="exceptional?"
        text="Tell us about your business, your challenges, and where you want to go."
      >
        <Button href={l("/contact")} variant="primary">Start the conversation</Button>
        <Button href={CONTACT.phoneHref} variant="on-dark">{CONTACT.phoneLabel}</Button>
        <Button href={CONTACT.whatsappHref} variant="on-dark" target="_blank" rel="noopener noreferrer">WhatsApp</Button>
      </ClosingCta>
    </PageShell>
  );
}
