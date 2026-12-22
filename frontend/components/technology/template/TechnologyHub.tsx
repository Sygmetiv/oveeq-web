import Link from "next/link";
import Button from "@/components/ui/Button";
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

/* Photos from /public/assets/images. To change one, put a new file there and change the name here. */
const IMG = "/assets/images/";
const CATEGORY_PHOTOS: Record<string, { src: string; art?: boolean }> = {
  infrastructure: { src: "servers-storage-overview.webp", art: true },
  cybersecurity: { src: "it-security.jpg" },
  software: { src: "pillar-digital-solutions.jpg" },
};
const HERO_PHOTOS = ["pillar-professional-services-v2.jpg", "hero-tech-visual.jpg", "pillar-hardware-infrastructure.jpg"];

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
  const brandCount = vendors.flat().length;

  return (
    <>
      <section className="th-hero" data-nav="dark">
        <div className="ds-container th-hero__grid">
          <div className="th-hero__copy" dir="auto">
            <p className="ds-eyebrow">{eyebrow}</p>
            <h1 className="th-hero__title">
              Technology chosen <span>on merit.</span>
            </h1>
            <p className="th-hero__lede">
              The platforms we know best across infrastructure, cybersecurity and software. We are vendor-independent: we recommend what fits your requirement.
            </p>
            <div className="th-hero__actions">
              <Button href={l("/contact")} variant="primary">Talk to an expert</Button>
              <Button href="#categories" variant="on-dark">Browse brands</Button>
            </div>
            <dl className="th-stats">
              <div>
                <dt>Brands</dt>
                <dd>{brandCount}</dd>
              </div>
              <div>
                <dt>Categories</dt>
                <dd>{categories.length}</dd>
              </div>
              <div>
                <dt>Accountable partner</dt>
                <dd>1</dd>
              </div>
            </dl>
          </div>

          <div className="th-ovals" aria-hidden="true">
            {HERO_PHOTOS.map((src) => (
              <span className="th-oval" key={src}>
                <img src={IMG + src} alt="" decoding="async" />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="th-cats" id="categories" data-nav="light">
        <div className="ds-container">
          <div dir="auto">
            <SectionHeading eyebrow="Three categories" title="Browse by" accent="category." />
          </div>
          <div className="th-cats__list">
            {categories.map((c, i) => (
              <article className="th-cat th-pop" key={c.slug}>
                <div className={CATEGORY_PHOTOS[c.slug]?.art ? "th-cat__photo th-cat__photo--art" : "th-cat__photo"}>
                  {CATEGORY_PHOTOS[c.slug] && <img src={IMG + CATEGORY_PHOTOS[c.slug].src} alt="" loading="lazy" decoding="async" />}
                </div>
                <div className="th-cat__copy" dir="auto">
                  <span className="th-cat__num" aria-hidden="true">0{i + 1}</span>
                  <h3 className="ds-h3">{c.name}</h3>
                  <p>{c.hero.sub}</p>
                  <ul className="th-cat__brands" aria-label={`${c.name} brands`}>
                    {vendors[i].map((v) => (
                      <li key={v.slug}>
                        <Link href={l(vendorPath({ category: v.category, slug: v.slug }))}>{v.name}</Link>
                      </li>
                    ))}
                  </ul>
                  <Link className="th-cat__go" href={l(categoryPath(c.slug))}>
                    Explore {c.name} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="th-needs" id="find-by-need" data-nav="light">
        <div className="ds-container">
          <div dir="auto">
            <SectionHeading eyebrow="Find by need" title="What are you" accent="looking for?" />
          </div>
          <div className="th-needs__wrap">
            <div className="th-needs__photo th-pop" aria-hidden="true">
              <img src={IMG + "networking-overview.webp"} alt="" loading="lazy" decoding="async" />
            </div>
            <ul className="th-needs__list">
              {NEEDS.map((n) => (
                <li key={n.path}>
                  <Link href={l(n.path)} dir="auto">
                    <span>{n.label}</span>
                    <span className="th-needs__arrow" aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="th-cta" data-nav="light">
        <div className="ds-container">
          <div className="th-cta__card th-pop ds-section--dark" dir="auto">
            <img className="th-cta__bg" src={IMG + "partners-our-commitment.jpg"} alt="" loading="lazy" decoding="async" />
            <h2 className="th-cta__title">
              Not sure which brand <span>fits?</span>
            </h2>
            <p>Tell us what you need and we will recommend the option that fits, whichever brand it is.</p>
            <div className="th-cta__actions">
              <Button href={l("/contact")} variant="white">Talk to our team</Button>
              <Button href={CONTACT.phoneHref} variant="on-dark"><bdi dir="ltr">{CONTACT.phoneLabel}</bdi></Button>
              <Button href={CONTACT.whatsappHref} variant="on-dark" target="_blank" rel="noopener noreferrer">WhatsApp</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
