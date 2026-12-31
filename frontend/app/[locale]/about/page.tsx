import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import Button from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("about", locale as Locale);
}

// The six principles merge the old "values" and "what makes us different" lists. They use the wording of the
// "what makes us different" list. The old value names (Purpose, Excellence, Trust, Freedom, Abundance, Partnership) were dropped.
const PRINCIPLES = [
  { title: "Vendor independence", text: "We are not contracted to push any brand. We recommend what is right for your situation, even when it earns us less." },
  { title: "We start with your business", text: "Before we suggest a solution, we invest time understanding how you operate and what you're building toward." },
  { title: "End-to-end ownership", text: "We take ownership of the outcome, from scoping through deployment and ongoing support. One team, one point of accountability." },
  { title: "Long-term thinking", text: "We design for where your business is going, not just where it is today, building scalability and total cost of ownership into every recommendation." },
  { title: "Honest counsel", text: "If something is not right for you, we will tell you, even if it means a smaller engagement. That trust matters more to us than any single deal." },
  { title: "Saudi at heart", text: "We understand the Saudi business environment: its pace, culture, and ambitions. A Saudi company, built here, for the businesses building this country's future." },
];

// From the old "What you can always expect from us" list, in the order a client meets them (order is new).
const EXPECT = [
  { title: "Honest advice", text: "Even when it's not what you want to hear, and even when it costs us the sale." },
  { title: "Solutions that fit", text: "Right-sized for your business, not oversold to justify a larger invoice." },
  { title: "Delivery that matches the proposal", text: "No surprises, no scope creep, no excuses." },
  { title: "Support you can actually reach", text: "A real team that responds, follows up, and follows through." },
  { title: "A long-term relationship", text: "Not a transaction. We measure our success by yours." },
];

const IMG = "/assets/images/";
const FACTS = ["Vendor independent", "Based in Riyadh", "One accountable team"];

const ICONS = {
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 12h.01",
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
  shield: "M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  unlock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.7-1.5",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5a6.5 6.5 0 0 1 3.5 5.5",
  scale: "M12 4v16M7 20h10M5 7h14M5 7l-3 6h6zM19 7l-3 6h6z",
  briefcase: "M3 8h18v12H3zM8 8V5h8v3M3 13h18",
  link: "M4 12h16M14 6l6 6-6 6M4 6v12",
  grow: "M3 17l6-6 4 4 8-8M15 7h6v6",
  chat: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
  pin: "M12 21s7-6 7-11.5a7 7 0 0 0-14 0C5 15 12 21 12 21zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
  check: "M5 12.5l4.5 4.5L19 7.5",
} as const;
type IconName = keyof typeof ICONS;

function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={ICONS[name]} />
    </svg>
  );
}

// The six value names from the old oveeq.com About page.
const VALUES: { name: string; icon: IconName }[] = [
  { name: "Purpose", icon: "compass" },
  { name: "Excellence", icon: "star" },
  { name: "Trust", icon: "shield" },
  { name: "Freedom", icon: "unlock" },
  { name: "Abundance", icon: "sun" },
  { name: "Partnership", icon: "people" },
];
// Same order as FACTS
const FACT_ICONS: IconName[] = ["scale", "pin", "people"];
// Same order as PRINCIPLES
const PRINCIPLE_ICONS: IconName[] = ["scale", "briefcase", "link", "grow", "chat", "pin"];

export default async function AboutPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const l = (p: string) => `/${locale}${p}`;
  return (
    <PageShell page="about" locale={locale}>
      <section className="ab-hero" data-nav="dark">
        <img className="ab-hero__sky" src={IMG + "riyadh-location-collage-v2.jpg"} alt="" fetchPriority="high" />
        <div className="ds-container">
          <div className="ab-hero__copy" dir="auto">
            <p className="ab-hero__tag"><Icon name="pin" />About OVEEQ · Riyadh</p>
            <h1 className="ab-hero__title">
              A Saudi technology company, <span>on your side.</span>
            </h1>
            <p className="ab-hero__lede">
              We are a Saudi technology company built on one conviction: businesses here deserve a technology partner
              genuinely on their side, vendor-independent and deeply capable.
            </p>
            <div className="ab-actions">
              <Button href={l("/contact")} variant="primary">Start the conversation</Button>
              <Button href="#story" variant="on-dark">Read our story</Button>
            </div>
          </div>
          <ul className="ab-facts">
            {FACTS.map((f, i) => (
              <li key={f} dir="auto">
                <span className="ab-ic"><Icon name={FACT_ICONS[i]} /></span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ab-vm" id="vision-mission" data-nav="light">
        <div className="ds-container ab-vm__grid">
          <div className="ab-vm__card ab-pop" dir="auto">
            <span className="ab-ic"><Icon name="eye" /></span>
            <h2 className="ab-eyebrow">Vision</h2>
            <p>Powering Saudi ambition through <span>world-class technology.</span></p>
          </div>
          <div className="ab-vm__card ab-vm__card--blue ab-pop" dir="auto">
            <span className="ab-ic"><Icon name="target" /></span>
            <h2 className="ab-eyebrow">Mission</h2>
            <p>
              We exist to give Saudi businesses an <span>unrivaled technological advantage.</span> The right tools. The
              right infrastructure. Always.
            </p>
          </div>
        </div>
      </section>

      <section className="ab-story" id="story" data-nav="light">
        <div className="ds-container ab-story__grid">
          <div className="ab-story__side">
            <div dir="auto">
              <p className="ab-eyebrow">Our story</p>
              <h2 className="ab-title">
                Where OVEEQ <span>comes from.</span>
              </h2>
            </div>
            <div className="ab-story__photo ab-pop">
              <img src={IMG + "pillar-professional-services-v2.jpg"} alt="" loading="lazy" decoding="async" />
            </div>
          </div>
          <div className="ab-story__text" dir="auto">
            <p>
              OVEEQ was founded on a straightforward observation: too many Saudi businesses were being underserved by
              their technology partners. Sold products they didn&apos;t need, given advice shaped by vendor incentives,
              and left without real support when things went wrong.
            </p>
            <p>
              We built OVEEQ to be the opposite of that. <strong>Vendor-independent by design.</strong> Every
              recommendation we make is built around what is right for the client, not what earns us a better margin.
            </p>
            <p>
              We believe that the businesses building Saudi Arabia&apos;s future deserve technology that actually works
              for them. Infrastructure that performs under real conditions. Partners who pick up the phone. Solutions
              that are still the right fit two years after they were installed.
            </p>
            <p>That belief is not a marketing line. It is the reason OVEEQ exists.</p>
            <blockquote className="ab-quote">
              <p>
                &ldquo;Too many businesses are sold what is convenient for the vendor. We exist to change that, one client at
                a time.&rdquo;
              </p>
              <footer>OVEEQ founding principle</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="ab-values" id="values" data-nav="dark">
        <div className="ds-container">
          <div className="ab-head" dir="auto">
            <p className="ab-eyebrow">Our values</p>
            <h2 className="ab-title">
              What we stand for, <span>every single day.</span>
            </h2>
          </div>
          <ul className="ab-values__list">
            {VALUES.map((v) => (
              <li key={v.name} className="ab-pop">
                <span className="ab-ic"><Icon name={v.icon} /></span>
                <h3 dir="auto">{v.name}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ab-why" id="principles" data-nav="light">
        <div className="ds-container">
          <div className="ab-head" dir="auto">
            <p className="ab-eyebrow">Why choose OVEEQ</p>
            <h2 className="ab-title">
              What makes us <span>different.</span>
            </h2>
            <p>
              These are the operating principles behind every recommendation we make, every project we deliver and every
              relationship we build.
            </p>
          </div>
          <ul className="ab-grid">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title} className="ab-pop" dir="auto">
                <span className="ab-ic"><Icon name={PRINCIPLE_ICONS[i]} /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ab-expect" id="expect" data-nav="light">
        <div className="ds-container ab-expect__grid">
          <div className="ab-expect__side">
            <div dir="auto">
              <p className="ab-eyebrow">Our commitment</p>
              <h2 className="ab-title">
                What you can always <span>expect from us.</span>
              </h2>
            </div>
            <div className="ab-expect__photo ab-pop">
              <img src={IMG + "partners-our-commitment.jpg"} alt="" loading="lazy" decoding="async" />
            </div>
          </div>
          <ol className="ab-list">
            {EXPECT.map((e, i) => (
              <li key={e.title} className="ab-pop" dir="auto">
                <span className="ab-list__num" aria-hidden="true">0{i + 1}</span>
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ab-cta" data-nav="light">
        <div className="ds-container">
          <div className="ab-cta__card ab-pop ds-section--dark" dir="auto">
            <h2>
              Ready to work with a partner <span>who&apos;s actually on your side?</span>
            </h2>
            <div className="ab-actions">
              <Button href={l("/contact")} variant="white">Start the conversation</Button>
              <Button href={l("/services")} variant="on-dark">View services</Button>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
