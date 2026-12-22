/**
 * TEMPORARY style guide for the shared components in components/ui (not linked anywhere, noindex).
 * Delete this folder in the Phase 7 clean-up, together with the other /dev pages.
 */
import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import Button from "@/components/ui/Button";
import Card, { CardLinks } from "@/components/ui/Card";
import ClosingCta from "@/components/ui/ClosingCta";
import Faq from "@/components/ui/Faq";
import Hero from "@/components/ui/Hero";
import LogoTile from "@/components/ui/LogoTile";
import ProcessSteps from "@/components/ui/ProcessSteps";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { content } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { vendorPath } from "@/lib/technology";

export const metadata: Metadata = { title: "TEMPORARY design system", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  const vendors = (await content.getVendors("infrastructure", locale)).slice(0, 5);
  return (
    <PageShell page="technology" locale={locale} jsonLd={[]}>
      <Hero
        tone="dark"
        eyebrow="Dark hero"
        title="Heading one,"
        accent="with accent"
        lede="Body copy sits in the lede style. This page only shows the shared components and carries no real content."
        actions={
          <>
            <Button href={`/${locale}/contact`} variant="primary">Primary button</Button>
            <Button href={`/${locale}/services`} variant="on-dark">Secondary on dark</Button>
          </>
        }
      />
      <Hero tone="light" eyebrow="Light hero" title="Heading one on light" lede="The only other hero tone." />
      <Section tone="light">
        <SectionHeading eyebrow="Section" title="Section heading" accent="with accent" lede="A short lede under the heading." />
        <div className="ds-grid ds-grid--3">
          <Card title="Card heading">
            <p>Card body text in the muted colour.</p>
            <CardLinks links={[{ href: `/${locale}/services`, label: "Services" }, { href: `/${locale}/about`, label: "About" }]} />
          </Card>
          <Card title="Linked card" href={`/${locale}/contact`}>
            <p>The whole card is one link.</p>
          </Card>
          <Card title="Third card">
            <p>Cards share height inside a grid row.</p>
          </Card>
        </div>
        <div style={{ marginTop: 32 }}>
          <Button href={`/${locale}/contact`} variant="secondary">Secondary button</Button>
        </div>
      </Section>
      <Section tone="pale">
        <SectionHeading title="Logo tiles" center />
        <div className="ds-logo-grid">
          {vendors.map((v) => (
            <LogoTile key={v.slug} name={v.name} logo={v.logo.src} href={`/${locale}${vendorPath({ category: "infrastructure", slug: v.slug })}`} />
          ))}
        </div>
      </Section>
      <Section tone="light">
        <SectionHeading title="Process steps" />
        <ProcessSteps steps={[{ title: "Step one", text: "Short description." }, { title: "Step two", text: "Short description." }, { title: "Step three", text: "Short description." }, { title: "Step four", text: "Short description." }]} />
      </Section>
      <Section tone="pale">
        <SectionHeading title="FAQ" center />
        <Faq items={[{ q: "A question?", a: "An answer." }, { q: "Another question?", a: "Another answer." }]} />
      </Section>
      <ClosingCta title="Closing call-to-action" text="One primary button at most.">
        <Button href={`/${locale}/contact`} variant="primary">Primary</Button>
        <Button href="tel:+000" variant="on-dark">Secondary</Button>
      </ClosingCta>
    </PageShell>
  );
}
