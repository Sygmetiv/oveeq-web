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
      <span className="hm-brands__bg" aria-hidden="true" />
      <Streaks />
      <div className="ds-container ds-fade">
        <div className="hm-brands__head" dir="auto">
          <SectionHeading eyebrow="Technology we work with" title="Leading platforms," accent="chosen on merit." lede="We are vendor-independent. We recommend what fits your business." />
        </div>

        {/* Tabs made with radio buttons, so they work without JavaScript */}
        <div className="hm-bx">
          {categories.map((c, i) => (
            <input key={c.slug} className="hm-bx__radio" type="radio" name="hm-brand" id={`hm-brand-${c.slug}`} defaultChecked={i === 0} />
          ))}
          <div className="hm-bx__tabs" data-nav="dark">
            {categories.map((c, i) => (
              <label key={c.slug} htmlFor={`hm-brand-${c.slug}`}>
                <span dir="auto">{c.name}</span>
                <span className="hm-bx__num">{vendorsByCategory[i].length}</span>
              </label>
            ))}
          </div>
          <div className="hm-bx__panels">
            {categories.map((c, i) => (
              <div className="hm-bx__panel" key={c.slug}>
                <div className="hm-bx__bar">
                  <h3 className="hm-bx__title" dir="auto">{c.name}</h3>
                  <p dir="auto">{CATEGORY_LINES[c.slug]}</p>
                  <Link className="hm-bx__all" href={href(locale, categoryPath(c.slug))} aria-label={`View all: ${c.name}`}>
                    <span dir="auto">View all <Arrow /></span>
                  </Link>
                </div>
                <ul className="hm-bx__grid">
                  {vendorsByCategory[i].map((v) => {
                    const key = fileKey(v.logo.src);
                    const symbol = SYMBOL_ONLY[key];
                    return (
                      <li key={v.slug}>
                        <Link className="hm-bx__cell" dir="ltr" href={href(locale, vendorPath({ category: v.category, slug: v.slug }))}>
                          <img src={v.logo.src} alt={symbol ? "" : v.name} style={{ height: symbol ?? LOGO_HEIGHT[key] ?? 30 }} loading="lazy" decoding="async" />
                          {symbol && <span>{v.name}</span>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* ── 2. Three service pillars (bento grid) ── */
/* To change a photo, replace the image file in /public/assets/images (same name), or change `image` below. 1600 × 1000 px works best.
   `focus` is the part of the photo to keep in view when the tile crops it (CSS object-position). */
const PILLAR_EXTRA: Record<string, { line: string; image?: string; focus?: string }> = {
  "hardware-infrastructure": { line: "The equipment your business runs on.", image: "/assets/images/home-pillar-hardware-infrastructure.webp" },
  "professional-services": { line: "Deployed, secured and supported properly.", image: "/assets/images/home-pillar-professional-services.webp", focus: "80% 50%" },
  "digital-solutions": { line: "Software and cloud that move you faster.", image: "/assets/images/home-pillar-digital-solutions.webp", focus: "60% 50%" },
};

export function HomePillars({ locale, pillars, pillarServices }: { locale: Locale; pillars: ServicePillar[]; pillarServices: Service[][] }) {
  const serviceCount = pillarServices.reduce((n, s) => n + s.length, 0);
  return (
    <Shell tone="pale" id="services" className="hm-pillars">
      <div className="ds-container ds-fade">
        <div dir="auto">
          <SectionHeading eyebrow="What we do" title="Three pillars." accent="One standard." />
        </div>
        <div className="hm-bn">
          {pillars.map((p, i) => (
            <article className="hm-bn__tile hm-bn__photo" key={p.slug} dir="auto">
              <img src={PILLAR_EXTRA[p.slug]?.image ?? p.image.src} alt="" width={1600} height={1000} style={{ objectPosition: PILLAR_EXTRA[p.slug]?.focus }} loading="lazy" decoding="async" />
              <Link className="hm-bn__go" href={href(locale, pillarPath(p.slug))} aria-label={`Explore ${p.name}`}>
                <span aria-hidden="true">↗</span>
              </Link>
              <h3 className="ds-h3">{p.name}</h3>
              <p>{PILLAR_EXTRA[p.slug]?.line ?? p.summary}</p>
              <ul>
                {pillarServices[i].map((s) => (
                  <li key={s.slug}>
                    <Link href={href(locale, servicePath({ pillarSlug: s.pillarSlug, slug: s.slug }))}>{s.name}</Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
          <div className="hm-bn__tile hm-bn__count" dir="auto">
            <img className="hm-bn__bg" src="/assets/images/home-tile-count-blue.webp" alt="" loading="lazy" decoding="async" />
            <strong>{serviceCount}</strong>
            <h3 className="ds-h3">services, one team</h3>
            <p>Supply, deployment and support with one accountable partner.</p>
          </div>
          <div className="hm-bn__tile hm-bn__ask" dir="auto">
            <img className="hm-bn__bg" src="/assets/images/home-tile-contact.webp" alt="" loading="lazy" decoding="async" />
            <h3 className="ds-h3">Not sure what you need?</h3>
            <Button href={href(locale, "/contact")} variant="white">
              <span dir="auto">Talk to an expert <Arrow /></span>
            </Button>
          </div>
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
      <div className="hm-sec hm-process ds-section ds-section--pale" data-nav="light">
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
const CTA_ICONS = {
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  shield: "M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  cloud: "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9z",
  network: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4",
  support: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z",
  data: "M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3",
  chat: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-1.5 1.5C10.5 20 4 13.5 3.5 5.5A1.5 1.5 0 0 1 5 4z",
  whatsapp: "M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5zM9 8.5c-.5 2.5 3.5 7 6.5 6.5l.5-1.5-2.2-1-1 1c-1.2-.5-2.3-1.6-2.8-2.8l1-1-1-2.2z",
  check: "M5 12.5l4.5 4.5L19 7.5",
} as const;

function CtaIcon({ name }: { name: keyof typeof CTA_ICONS }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={CTA_ICONS[name]} />
    </svg>
  );
}

const CTA_ORBIT = ["server", "shield", "cloud", "network", "support", "data"] as const;

export function HomeCta({ locale }: { locale: Locale }) {
  return (
    <Shell tone="pale" className="hm-cta">
      <div className="ds-container ds-fade">
        <div className="hm-panel" data-nav="dark">
          <Streaks />
          <span className="hm-panel__ring" aria-hidden="true" />
          <span className="hm-panel__ring hm-panel__ring--inner" aria-hidden="true" />
          <ul className="hm-orbit" aria-hidden="true">
            {CTA_ORBIT.map((name) => (
              <li key={name}><CtaIcon name={name} /></li>
            ))}
          </ul>
          <div className="hm-panel__body">
            <span className="hm-panel__badge"><CtaIcon name="chat" /><span dir="auto">Let&apos;s talk</span></span>
            <h2 className="ds-h2" dir="auto">
              Ready to build something <span className="ds-accent">exceptional?</span>
            </h2>
            <p dir="auto">Tell us about your business, your challenges, and where you want to go.</p>
            <div className="hm-panel__actions">
              <Button href={href(locale, "/contact")} variant="primary">
                <CtaIcon name="chat" />
                <span dir="auto">Start the conversation <Arrow /></span>
              </Button>
              <Button href={CONTACT.phoneHref} variant="on-dark"><CtaIcon name="phone" />{CONTACT.phoneLabel}</Button>
              <Button href={CONTACT.whatsappHref} variant="on-dark" target="_blank" rel="noopener noreferrer"><CtaIcon name="whatsapp" />WhatsApp</Button>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
