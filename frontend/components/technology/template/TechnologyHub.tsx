import Link from "next/link";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ClosingCta from "@/components/ui/ClosingCta";
import Hero from "@/components/ui/Hero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Category, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";
import { categoryPath, vendorPath } from "@/lib/technology";

/**
 * "Find by need": each link goes to an existing page, so no new relationship between a need and a brand is claimed.
 * NEW DRAFT COPY (the labels).
 */
const NEEDS = [
  { label: "Backup and recovery", path: "/services/professional-services/disaster-recovery" },
  { label: "Firewalls and network security", path: "/services/hardware-infrastructure/security-appliances" },
  { label: "Servers and storage", path: "/services/hardware-infrastructure/servers-storage" },
  { label: "Networking and Wi-Fi", path: "/services/hardware-infrastructure/networking" },
  { label: "Security software and endpoints", path: "/services/digital-solutions/cyber-software" },
  { label: "Software and licensing", path: "/technology/software" },
  { label: "Collaboration and communication", path: "/services/digital-solutions/collaboration" },
  { label: "Cloud services", path: "/services/digital-solutions/cloud-services" },
  { label: "Power and data centre", path: "/services/hardware-infrastructure/power-dc" },
];

/** Used by /technology and by /partners (the same overview, so there is one set of components to maintain). */
export default function TechnologyHub({
  locale,
  categories,
  vendors,
  eyebrow = "Technology",
}: {
  locale: Locale;
  categories: Category[];
  vendors: VendorSummary[][];
  eyebrow?: string;
}) {
  const l = (p: string) => `/${locale}${p}`;
  return (
    <>
      <Hero
        tone="dark"
        eyebrow={eyebrow}
        title="Technology chosen"
        accent="on merit."
        lede="The platforms we know best across infrastructure, cybersecurity and software. We are vendor-independent: we recommend what fits your requirement."
        actions={
          <>
            <Button href={l("/contact")} variant="primary">Talk to an expert</Button>
            <Button href="#find-by-need" variant="on-dark">Find by need</Button>
          </>
        }
      />

      <Section tone="light" id="categories">
        <SectionHeading eyebrow="Three categories" title="Browse by" accent="category." />
        <div className="ds-grid ds-grid--3">
          {categories.map((c, i) => (
            <Card key={c.slug}>
              <h3 className="ds-h3">
                <Link className="ds-card__title-link" href={l(categoryPath(c.slug))}>{c.name}</Link>
              </h3>
              <p>{c.hero.sub}</p>
              <ul className="ds-tags" aria-label={`${c.name} brands`}>
                {vendors[i].map((v) => (
                  <li key={v.slug}>
                    <Link href={l(vendorPath({ category: v.category, slug: v.slug }))} aria-label={v.name} className="ds-tags__logo">
                      <img src={v.logo.src} alt="" height={22} loading="lazy" decoding="async" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className="ds-card__more" href={l(categoryPath(c.slug))}>Explore {c.name} →</Link>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="pale" id="find-by-need">
        <SectionHeading eyebrow="Find by need" title="What are you" accent="looking for?" />
        <ul className="ds-needs">
          {NEEDS.map((n) => (
            <li key={n.path}>
              <Link href={l(n.path)}>{n.label}</Link>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta title="Not sure which brand" accent="fits?" text="Tell us what you need and we will recommend the option that fits, whichever brand it is.">
        <Button href={l("/contact")} variant="primary">Talk to our team</Button>
        <Button href={CONTACT.phoneHref} variant="on-dark">{CONTACT.phoneLabel}</Button>
        <Button href={CONTACT.whatsappHref} variant="on-dark" target="_blank" rel="noopener noreferrer">WhatsApp</Button>
      </ClosingCta>
    </>
  );
}
