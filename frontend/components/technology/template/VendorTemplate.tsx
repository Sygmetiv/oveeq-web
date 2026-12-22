import JsonLd from "@/components/common/JsonLd";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ClosingCta from "@/components/ui/ClosingCta";
import Faq from "@/components/ui/Faq";
import Hero from "@/components/ui/Hero";
import LogoTile from "@/components/ui/LogoTile";
import MoreList from "@/components/ui/MoreList";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getDictionary } from "@/lib/content/dictionary";
import { quoteHref, servicePath } from "@/lib/content/links";
import type { Category, Service, Vendor, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";
import { categoryPath, vendorPath } from "@/lib/technology";

const LEVEL = { core: "Core", supported: "Supported", "not-offered": "Not offered" } as const;

/**
 * The one vendor page. Order: hero > supply > use cases > related services > other vendors > faq > closing.
 * Everything comes from the vendor's existing content; a section is left out when its data is missing.
 * "Related services" are the services whose own brand list contains this vendor (no new relationships).
 */
export default function VendorTemplate({
  locale,
  vendor,
  category,
  services,
  others,
}: {
  locale: Locale;
  vendor: Vendor;
  category: Category;
  services: Service[];
  others: VendorSummary[];
}) {
  const l = (p: string) => `/${locale}${p}`;
  const dict = getDictionary(locale);
  const h = vendor.hero.headline;
  const families = vendor.productFamilies ?? [];
  const platforms = vendor.featuredPlatforms?.items ?? [];
  const useCases = vendor.threatMap?.items?.length
    ? vendor.threatMap.items.map((t) => ({ title: t.threat, text: t.text, meta: t.control }))
    : (vendor.intro?.benefits ?? []).map((b) => ({ title: b.title, text: b.text, meta: undefined as string | undefined }));
  const related = services.filter((s) => s.relatedVendors.includes(vendor.slug));
  const otherVendors = others.filter((o) => o.slug !== vendor.slug);
  const faqItems = (vendor.faq?.items ?? []).map((i) => ({ q: i.question, a: i.answer }));
  const faqLd = vendor.faq?.verified && faqItems.length
    ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }]
    : null;
  const ctaTag = (vendor.cta?.tag ?? dict.cta.defaultTag).replace("{vendor}", vendor.name);
  const ctaTitle = (vendor.cta?.title ?? dict.cta.defaultTitle).replace("{vendor}", vendor.name);

  return (
    <>
      {faqLd && <JsonLd data={faqLd} />}
      <Hero
        tone="dark"
        top={
          <Breadcrumb
            items={[
              { label: "Technology", href: l("/technology") },
              { label: category.name, href: l(categoryPath(category.slug)) },
              { label: vendor.name },
            ]}
          />
        }
        eyebrow={vendor.hero.eyebrow}
        title={h.before ?? ""}
        accent={h.highlight}
        after={h.after}
        lede={vendor.hero.paragraph}
        actions={
          <>
            <Button href={quoteHref(locale, vendor.name)} variant="primary">Talk to an expert about {vendor.name}</Button>
            <Button href={CONTACT.phoneHref} variant="on-dark">{CONTACT.phoneLabel}</Button>
          </>
        }
        media={
          <div className="ds-hero__logo">
            <img src={vendor.logo.src} alt={vendor.logo.alt || vendor.name} height={56} />
          </div>
        }
      />

      {(families.length > 0 || platforms.length > 0) && (
        <Section tone="light" id="supply">
          <SectionHeading eyebrow={vendor.name} title="What we" accent="supply." />
          {families.length > 0 && (
            <MoreList
              items={families.map((f) => (
                <Card key={f.slug} title={f.title}>
                  <p>{f.text}</p>
                  {f.tags.length > 0 && (
                    <ul className="ds-tags">
                      {f.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                </Card>
              ))}
            />
          )}
          {platforms.length > 0 && (
            <>
              <h3 className="ds-h3 ds-subhead">Featured platforms</h3>
              <div className="ds-grid ds-grid--3">
                {platforms.map((p) => (
                  <Card key={p.name} title={p.name} href={quoteHref(locale, p.topic)}>
                    <p>{p.text.join(" ")}</p>
                    <span className="ds-card__more">{p.cta ?? "Talk to us"} →</span>
                  </Card>
                ))}
              </div>
            </>
          )}
          {vendor.coverage && vendor.coverage.length > 0 && (
            <>
              <h3 className="ds-h3 ds-subhead">Coverage</h3>
              <ul className="ds-tags">
                {vendor.coverage.map((c) => (
                  <li key={c.domain}>
                    {c.label}: {LEVEL[c.level]}
                  </li>
                ))}
              </ul>
            </>
          )}
        </Section>
      )}

      {useCases.length > 0 && (
        <Section tone="pale" id="use-cases">
          <SectionHeading eyebrow="Use cases" title="Where it" accent="helps." />
          <MoreList
            items={useCases.map((u) => (
              <Card key={u.title} title={u.title}>
                <p>{u.text}</p>
                {u.meta && <p><strong>Control:</strong> {u.meta}</p>}
              </Card>
            ))}
          />
        </Section>
      )}

      {related.length > 0 && (
        <Section tone="light" id="related-services">
          <SectionHeading eyebrow="Services" title="Related" accent="services." />
          <div className="ds-grid ds-grid--3">
            {related.map((s) => (
              <Card key={s.slug} title={s.name} href={l(servicePath(s))}>
                <p>{s.summary}</p>
                <span className="ds-card__more">View service →</span>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {otherVendors.length > 0 && (
        <Section tone="pale" id="other-vendors">
          <SectionHeading eyebrow={category.name} title="Other" accent="vendors." />
          <div className="ds-logo-grid">
            {otherVendors.map((o) => (
              <LogoTile key={o.slug} name={o.name} logo={o.logo.src} href={l(vendorPath({ category: o.category, slug: o.slug }))} />
            ))}
          </div>
        </Section>
      )}

      {faqItems.length > 0 && (
        <Section tone="light" id="faq">
          <SectionHeading eyebrow="Questions" title="Frequently asked" accent="questions." center />
          <Faq items={faqItems} />
        </Section>
      )}

      <ClosingCta title={ctaTitle} text={ctaTag}>
        <Button href={quoteHref(locale, vendor.name)} variant="primary">{dict.cta.button}</Button>
        <Button href={CONTACT.phoneHref} variant="on-dark">{CONTACT.phoneLabel}</Button>
        <Button href={CONTACT.whatsappHref} variant="on-dark" target="_blank" rel="noopener noreferrer">WhatsApp</Button>
      </ClosingCta>
    </>
  );
}
