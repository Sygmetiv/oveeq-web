import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ClosingCta from "@/components/ui/ClosingCta";
import Faq from "@/components/ui/Faq";
import Hero from "@/components/ui/Hero";
import LogoTile from "@/components/ui/LogoTile";
import ProcessSteps from "@/components/ui/ProcessSteps";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { getDictionary } from "@/lib/content/dictionary";
import { quoteHref } from "@/lib/content/links";
import type { Category, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";
import { vendorPath } from "@/lib/technology";
import Scene from "./Scene";

/** The one category page. Order: hero > logos > capabilities > how we deliver > faq > closing. */
export default function CategoryTemplate({ locale, category, vendors }: { locale: Locale; category: Category; vendors: VendorSummary[] }) {
  const l = (p: string) => `/${locale}${p}`;
  const faq = getDictionary(locale).categoryFaq[category.slug];
  return (
    <>
      <Hero
        tone="dark"
        top={<Breadcrumb items={[{ label: "Technology", href: l("/technology") }, { label: category.name }]} />}
        eyebrow={category.name}
        title={category.hero.title}
        accent={category.hero.accent}
        lede={category.hero.sub}
        actions={
          <>
            <Button href={quoteHref(locale, category.name)} variant="primary">Talk to an expert</Button>
            <Button href="#brands" variant="on-dark">See the brands</Button>
          </>
        }
        media={<Scene slug={category.slug} locale={locale} />}
      />

      <Section tone="light" id="brands">
        <SectionHeading eyebrow="Brands" title={category.landscape.title} accent={category.landscape.accent} lede={category.landscape.body} />
        <div className="ds-logo-grid">
          {vendors.map((v) => (
            <LogoTile key={v.slug} name={v.name} logo={v.logo.src} href={l(vendorPath({ category: v.category, slug: v.slug }))} />
          ))}
        </div>
      </Section>

      <Section tone="pale" id="capabilities">
        <SectionHeading eyebrow="Capabilities" title={category.pillar.title} accent={category.pillar.accent} lede={category.pillar.desc} />
        <div className="ds-grid ds-grid--2">
          {category.pillar.items.map((i) => (
            <Card key={i.name} title={i.name}>
              <p>{i.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="light" id="how-we-deliver">
        <SectionHeading eyebrow={category.process.eyebrow} title={category.process.title} accent={category.process.accent} lede={category.process.body} />
        <ProcessSteps steps={category.process.steps.map((s) => ({ title: s.name, text: s.desc }))} />
      </Section>

      <Section tone="pale" id="faq">
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} accent={faq.accent} lede={faq.lead} center />
        <Faq items={faq.items.map((i) => ({ q: i.question, a: i.answer }))} />
      </Section>

      <ClosingCta title="Tell us what you need," accent="we will recommend what fits." text={`Considering ${category.name}?`}>
        <Button href={quoteHref(locale, category.name)} variant="primary">Talk to an expert</Button>
        <Button href={CONTACT.phoneHref} variant="on-dark">{CONTACT.phoneLabel}</Button>
        <Button href={CONTACT.whatsappHref} variant="on-dark" target="_blank" rel="noopener noreferrer">WhatsApp</Button>
      </ClosingCta>
    </>
  );
}
