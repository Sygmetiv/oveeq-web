import Link from "next/link";
import Button from "@/components/ui/Button";
import { pillarPath, servicePath } from "@/lib/content/links";
import type { Service, ServicePillar } from "@/lib/content/types";
import type { Locale } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";

/** Which pillar to start with */
const HOW_TO_CHOOSE = [
  { need: "You need equipment, specified and supplied", slug: "hardware-infrastructure" },
  { need: "You need people to plan, deploy or run your technology", slug: "professional-services" },
  { need: "You need software, platforms or cloud", slug: "digital-solutions" },
];

/* Photos from /public/assets/images. An oval in the hero without an entry here uses the pillar's own picture. */
const IMG = "/assets/images/";
const DOOR_PHOTOS: Record<string, string> = {
  "hardware-infrastructure": "services-door-hardware.webp",
  "digital-solutions": "services-door-digital.webp",
};
const SECTION_PHOTOS: Record<string, { src: string; art?: boolean }> = {
  "hardware-infrastructure": { src: "servers-storage-overview.webp", art: true },
  "professional-services": { src: "partners-our-commitment.jpg" },
  "digital-solutions": { src: "it-security.jpg" },
};

export default function ServicesHub({ locale, pillars, perPillar }: { locale: Locale; pillars: ServicePillar[]; perPillar: Service[][] }) {
  const l = (p: string) => `/${locale}${p}`;
  const total = perPillar.reduce((n, s) => n + s.length, 0);

  return (
    <>
      <section className="sv-hero" data-nav="dark">
        <div className="ds-container">
          <div className="sv-hero__copy" dir="auto">
            <p className="ds-eyebrow">Our services</p>
            <h1 className="sv-hero__title">
              Three pillars. <span>One standard.</span>
            </h1>
            <p className="sv-hero__lede">
              Every service we deliver is built around what your business actually needs, not a product catalogue pushed your way.
            </p>
            <div className="sv-actions">
              <Button href={l("/contact")} variant="primary">Talk to an expert</Button>
              <Button href="#how-to-choose" variant="on-dark">Help me choose</Button>
            </div>
          </div>
          {/* The three doors: each jumps to its pillar below */}
          <ul className="sv-doors">
            {pillars.map((p, i) => (
              <li key={p.slug}>
                <a href={`#${p.hubId}`} dir="auto">
                  <img src={DOOR_PHOTOS[p.slug] ? IMG + DOOR_PHOTOS[p.slug] : p.image.src} alt="" decoding="async" />
                  <span className="sv-doors__text">
                    <strong>{p.name}</strong>
                    <span>{perPillar[i].length} services</span>
                  </span>
                  <span className="sv-doors__go" aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {pillars.map((p, i) => {
        const photo = SECTION_PHOTOS[p.slug] ?? { src: "" };
        const tone = ["light", "dark", "pale"][i % 3];
        return (
          <section className={`sv-pillar sv-pillar--${tone}`} id={p.hubId} key={p.slug} data-nav={tone === "dark" ? "dark" : "light"}>
            <div className={i % 2 ? "ds-container sv-pillar__grid sv-pillar__grid--flip" : "ds-container sv-pillar__grid"}>
              <div className="sv-pillar__media sv-pop" aria-hidden="true">
                <div className={photo.art ? "sv-pillar__photo sv-pillar__photo--art" : "sv-pillar__photo"}>
                  <img src={photo.src ? IMG + photo.src : p.image.src} alt="" loading="lazy" decoding="async" />
                </div>
                <span className="sv-pillar__badge">
                  <strong>{perPillar[i].length}</strong> services
                </span>
              </div>
              <div dir="auto">
                <p className="sv-pillar__num" aria-hidden="true">0{i + 1}</p>
                <h2 className="sv-pillar__title">{p.name}</h2>
                <p className="sv-pillar__lede">{p.summary}</p>
                <ul className="sv-list">
                  {perPillar[i].map((s) => (
                    <li key={s.slug}>
                      <Link href={l(servicePath(s))}>
                        <span>{s.name}</span>
                        <span className="sv-list__go" aria-hidden="true">↗</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link className="sv-pillar__more" href={l(pillarPath(p.slug))}>
                  Explore {p.name} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </section>
        );
      })}

      <section className="sv-choose" id="how-to-choose" data-nav="light">
        <div className="ds-container">
          <div className="sv-choose__head" dir="auto">
            <p className="ds-eyebrow">Not sure where to start?</p>
            <h2 className="sv-pillar__title">
              How to <span>choose.</span>
            </h2>
          </div>
          <ul className="sv-choose__list">
            {HOW_TO_CHOOSE.map((h) => {
              const p = pillars.find((x) => x.slug === h.slug);
              return p ? (
                <li key={h.slug} className="sv-pop">
                  <Link href={l(pillarPath(p.slug))} dir="auto">
                    <img src={p.image.src} alt="" loading="lazy" decoding="async" />
                    <strong>{h.need}</strong>
                    <span>{p.name} →</span>
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </div>
      </section>

      {/* sv-hubcta, not sv-cta: the service detail pages already use sv-cta */}
      <section className="sv-hubcta" data-nav="light">
        <div className="ds-container">
          <div className="sv-hubcta__card sv-pop ds-section--dark" dir="auto">
            <img src={IMG + "riyadh-kafd-metro.jpg"} alt="" loading="lazy" decoding="async" />
            <h2 className="sv-hubcta__title">
              Not sure which service <span>fits?</span>
            </h2>
            <p>Tell us about your business and we will point you to the right starting point. {total} services, one team.</p>
            <div className="sv-actions sv-actions--center">
              <Button href={l("/contact")} variant="white">
                <svg className="sv-btn-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /></svg>
                Talk to our team
              </Button>
              <Button href={CONTACT.phoneHref} variant="on-dark" className="sv-btn-call">
                <svg className="sv-btn-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
                <bdi dir="ltr">{CONTACT.phoneLabel}</bdi>
              </Button>
              <Button href={CONTACT.whatsappHref} variant="on-dark" className="sv-btn-wa" target="_blank" rel="noopener noreferrer">
                <svg className="sv-btn-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6z" /><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-.8-.4-1.6-1.2-2-2l.8-1-1-2z" /></svg>
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
