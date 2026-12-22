import Link from "next/link";
import type { ReactNode } from "react";
import StepIllustration, { type StepIllustrationKey } from "@/components/technology/shared/StepIllustrations";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { pillarPath, servicePath } from "@/lib/content/links";
import type { Category, Service, ServicePillar, VendorSummary } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";
import { categoryPath, vendorPath } from "@/lib/technology";

const href = (locale: Locale, path: string) => `/${locale}${path}`;

function Arrow() {
  return <span className="hm-arrow" aria-hidden="true">→</span>;
}

/* Decorative light streaks, same family as the hero */
function Streaks() {
  return (
    <svg className="hm-streaks" viewBox="0 0 600 500" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#3385ff">
        <path d="M120 520C260 330 420 170 660 60" strokeWidth="28" opacity="0.12" />
        <path d="M140 520C280 340 430 190 660 85" strokeWidth="3" opacity="0.7" />
        <path d="M200 520C330 380 470 260 660 180" strokeWidth="1" opacity="0.5" />
        <path d="M0 500C220 440 420 420 660 340" strokeWidth="1" opacity="0.35" />
      </g>
    </svg>
  );
}

function Shell({ tone, id, className, label, children }: { tone: "light" | "pale" | "dark"; id?: string; className: string; label?: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={label} className={`ds-section ds-section--${tone} hm-sec ${className}`} data-nav={tone === "dark" ? "dark" : "light"}>
      {children}
    </section>
  );
}

/* ── 1. Technology brands, grouped by category ── */
const CATEGORY_LINES: Record<string, string> = {
  infrastructure: "Servers, storage, networking and power.",
  cybersecurity: "Protection for networks, endpoints and identities.",
  software: "Cloud, virtualisation, backup and collaboration.",
};

/* Logo heights in px (by file name) so different shapes look equally big. Default 30. */
const LOGO_HEIGHT: Record<string, number> = {
  dell: 46, cisco: 38, synology: 28, kemp: 38, f5: 42, gfisoftware: 40, microsoft: 28, vmware: 22, veeam: 22, redhat: 34,
  logitech: 40, kaspersky: 28, veritas: 22, avaya: 32, ribbon: 34, barracuda: 32, beyondtrust: 32,
};
/* These files are only a symbol, so the name is written beside it */
const SYMBOL_ONLY: Record<string, number> = { schneiderelectric: 34, paloaltonetworks: 26, fortinet: 26, trendmicro: 34 };
const fileKey = (src: string) => src.split("/").pop()!.replace(/\.\w+$/, "").replace(/-(v2|red)$/, "");

export function HomeBrands({ locale, categories, vendorsByCategory }: { locale: Locale; categories: Category[]; vendorsByCategory: VendorSummary[][] }) {
  return (
    <Shell tone="light" className="hm-brands" label="Technology brands">
      <div className="ds-container ds-fade">
        <div dir="auto">
          <SectionHeading eyebrow="Technology we work with" title="Leading platforms," accent="chosen on merit." lede="We are vendor-independent. We recommend what fits your business." />
        </div>
        {categories.map((c, i) => (
          <div className="hm-group" key={c.slug}>
            <div className="hm-group__head" dir="auto">
              <h3 className="ds-h3">{c.name}</h3>
              <p>{CATEGORY_LINES[c.slug]}</p>
              <Link className="hm-group__all" href={href(locale, categoryPath(c.slug))} aria-label={`View all: ${c.name}`}>
                View all <Arrow />
              </Link>
            </div>
            <ul className="hm-tiles">
              {vendorsByCategory[i].map((v) => {
                const key = fileKey(v.logo.src);
                const symbol = SYMBOL_ONLY[key];
                return (
                  <li key={v.slug}>
                    <Link className="hm-tile" dir="ltr" href={href(locale, vendorPath({ category: v.category, slug: v.slug }))}>
                      <img src={v.logo.src} alt={symbol ? "" : v.name} style={{ height: symbol ?? LOGO_HEIGHT[key] ?? 30 }} loading="lazy" decoding="async" />
                      {symbol && <span>{v.name}</span>}
                    </Link>
                  </li>
                );
              })}
              <li className="hm-tiles__more">
                <Link className="hm-tile" href={href(locale, categoryPath(c.slug))} aria-label={`View all: ${c.name}`}>
                  <span dir="auto">View all <Arrow /></span>
                </Link>
              </li>
            </ul>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/* ── 2. Three service pillars ── */
/* To change a photo, replace the image file (same name), or set `image` below to another file in /public. 1200 × 750 px works best. */
const PILLAR_EXTRA: Record<string, { tag: string; text: string; icon: string; image?: string }> = {
  "hardware-infrastructure": {
    tag: "Network Infrastructure",
    text: "Networking equipment, servers and storage, and security appliances, sourced from the world's leading manufacturers.",
    icon: "M3 5h13v10H3zM8 19h5M10.5 15v4M19 5h2v14h-2z",
  },
  "professional-services": {
    tag: "Expert Services",
    text: "Cybersecurity consulting, cloud migration, and managed IT support, end to end.",
    icon: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  },
  "digital-solutions": {
    tag: "Cloud & Software",
    text: "Cloud services, cybersecurity software, and AI-powered analytics: the intelligent layer that makes your business faster.",
    icon: "M14 4c3-1 5-1 6-1 0 1 0 3-1 6l-6 6-4-4zM9 11H5l3-4h4M13 15v4l4-3v-4M7 15l-3 5 5-3",
  },
};

export function HomePillars({ locale, pillars, pillarServices }: { locale: Locale; pillars: ServicePillar[]; pillarServices: Service[][] }) {
  return (
    <Shell tone="light" id="services" className="hm-pillars">
      <div className="ds-container ds-fade">
        <header className="hm-pillars__head">
          <div dir="auto">
            <p className="hm-pill">What we do</p>
            <h2 className="ds-h2">
              Three pillars. <span className="ds-accent">One standard.</span>
            </h2>
          </div>
          <p className="hm-pillars__lede" dir="auto">
            Three areas of deep expertise, one uncompromising commitment to performance.
          </p>
        </header>
        <div className="hm-cards">
          {pillars.map((p, i) => {
            const extra = PILLAR_EXTRA[p.slug];
            return (
              <article className="hm-card" key={p.slug}>
                <div className="hm-card__media">
                  <img src={extra?.image ?? p.image.src} alt="" width={1200} height={750} loading="lazy" decoding="async" />
                  {extra && <span className="hm-card__tag" dir="auto">{extra.tag}</span>}
                </div>
                <div className="hm-card__body" dir="auto">
                  <div className="hm-card__top">
                    <span className="hm-card__icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={extra?.icon} />
                      </svg>
                    </span>
                    <span className="hm-card__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="ds-h3">{p.name}</h3>
                  <p>{extra?.text ?? p.summary}</p>
                  <ul>
                    {pillarServices[i].map((s) => (
                      <li key={s.slug}>
                        <Link href={href(locale, servicePath({ pillarSlug: s.pillarSlug, slug: s.slug }))}>{s.name}</Link>
                      </li>
                    ))}
                  </ul>
                  <Link className="hm-card__more" href={href(locale, pillarPath(p.slug))} aria-label={`Learn more: ${p.name}`}>
                    <span dir="auto">Learn more <Arrow /></span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Shell>
  );
}

/* ── 3. Why OVEEQ ── */
const REASONS = [
  { title: "Vendor-independent", text: "We are not contracted to push any single brand." },
  { title: "One accountable team", text: "Discovery, design, deployment and support in one place." },
  { title: "Riyadh and Dammam", text: "Serving government, semi-government and corporate clients Kingdom-wide." },
  { title: "Saudi Vision 2030", text: "A Saudi technology company aligned with the national direction." },
];

export function HomeWhy({ vendorCount, pillarCount, serviceCount }: { vendorCount: number; pillarCount: number; serviceCount: number }) {
  const numbers = [
    { n: vendorCount, label: "Technology brands" },
    { n: pillarCount, label: "Service pillars" },
    { n: serviceCount, label: "Services" },
  ];
  return (
    <Shell tone="dark" className="hm-why">
      <Streaks />
      <div className="ds-container ds-fade hm-why__grid">
        <div dir="auto">
          <SectionHeading eyebrow="Why OVEEQ" title="Built different." accent="On purpose." lede="Every recommendation is built around what is right for your business, not what earns us a better margin." />
          <dl className="hm-numbers">
            {numbers.map((x) => (
              <div key={x.label}>
                <dt>{x.label}</dt>
                <dd>{x.n}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ul className="hm-reasons">
          {REASONS.map((r) => (
            <li key={r.title} dir="auto">
              <h3 className="ds-h3">{r.title}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Shell>
  );
}

/* ── 4. How we work ── */
/* Same artwork as the vendor pages, in the order of HOME_STEPS */
const STEP_ART: StepIllustrationKey[] = ["assess", "specify", "deploy", "support"];

/* `children` is the dark section above: on desktop it shares one background and one set of curves with the band */
export function HomeProcess({ steps, children }: { steps: { title: string; text: string }[]; children: ReactNode }) {
  return (
    <>
      <div className="hm-flow">
        <Streaks />
        {children}
        {/* Dark band: the step cards cross its bottom edge */}
        <section id="how-we-work" className="hm-process__band ds-section--dark" data-nav="dark">
          <div className="ds-container ds-fade" dir="auto">
            <SectionHeading center eyebrow="How we work" title="From first conversation" accent="to ongoing support." lede="Every project follows the same disciplined path, whichever brand fits best." />
          </div>
        </section>
      </div>
      <div className="hm-sec hm-process ds-section ds-section--light" data-nav="light">
        <div className="ds-container hm-process__body">
          <ol className="hm-steps">
            {steps.map((s, i) => (
              <li key={s.title} dir="auto">
                <span className="hm-steps__num" aria-hidden="true">{i + 1}</span>
                <StepIllustration className="hm-steps__art" name={STEP_ART[i]} />
                <h3 className="ds-h3">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="hm-process__note" dir="auto">
            <span aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5.5 12.5l4.5 4.5 8.5-9.5" />
              </svg>
            </span>
            Whatever is specified, it is documented, tested and handed over with the same process we apply to every platform.
          </p>
        </div>
      </div>
    </>
  );
}

/* ── 5. Questions ── */
export function HomeFaq({ locale, items }: { locale: Locale; items: { q: string; a: string }[] }) {
  return (
    <Shell tone="pale" id="faq" className="hm-faq">
      <div className="ds-container ds-fade hm-faq__grid">
        <div dir="auto">
          <SectionHeading eyebrow="Common questions" title="Frequently asked" accent="questions." lede="Didn't find your answer?" />
          <Button href={href(locale, "/contact")} variant="secondary">
            <span dir="auto">Ask our team <Arrow /></span>
          </Button>
        </div>
        <div>
          {items.map((it, i) => (
            <details className="hm-faq__item" key={it.q} open={i === 0} dir="auto">
              <summary>{it.q}</summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Shell>
  );
}

/* ── 6. Final banner ── */
export function HomeCta({ locale }: { locale: Locale }) {
  return (
    <Shell tone="light" className="hm-cta">
      <div className="ds-container ds-fade">
        <div className="hm-panel" data-nav="dark">
          <Streaks />
          <h2 className="ds-h2" dir="auto">
            Ready to build something <span className="ds-accent">exceptional?</span>
          </h2>
          <p dir="auto">Tell us about your business, your challenges, and where you want to go.</p>
          <div className="hm-panel__actions">
            <Button href={href(locale, "/contact")} variant="primary">
              <span dir="auto">Start the conversation <Arrow /></span>
            </Button>
            <Button href={CONTACT.phoneHref} variant="on-dark">{CONTACT.phoneLabel}</Button>
            <Button href={CONTACT.whatsappHref} variant="on-dark" target="_blank" rel="noopener noreferrer">WhatsApp</Button>
          </div>
        </div>
      </div>
    </Shell>
  );
}
