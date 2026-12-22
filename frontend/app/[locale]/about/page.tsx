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

export default async function AboutPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const l = (p: string) => `/${locale}${p}`;
  return (
    <PageShell page="about" locale={locale}>
      <section className="ab-hero" data-nav="dark">
        <div className="ds-container">
          <div dir="auto">
            <p className="ab-eyebrow">About OVEEQ</p>
            <h1 className="ab-hero__title">
              A Saudi technology company, <span>on your side.</span>
            </h1>
            <p className="ab-hero__lede">
              We are a Saudi technology company built on one conviction: businesses here deserve a technology partner
              genuinely on their side, vendor-independent and deeply capable.
            </p>
          </div>
          <figure className="ab-hero__photo">
            <img
              src={IMG + "riyadh-location-collage-v2.jpg"}
              width={2400}
              height={543}
              alt="Riyadh skyline silhouetted against a dramatic sunset, with the Kingdom Centre Tower at the horizon"
              fetchPriority="high"
            />
          </figure>
          <ul className="ab-facts">
            {FACTS.map((f) => (
              <li key={f} dir="auto">{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ab-story" id="story" data-nav="light">
        <div className="ds-container ab-story__grid">
          <div dir="auto">
            <p className="ab-eyebrow">Our story</p>
            <h2 className="ab-title">
              Where OVEEQ <span>comes from.</span>
            </h2>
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
          </div>
          <div className="ab-story__media">
            <div className="ab-story__photo ab-pop">
              <img src={IMG + "pillar-professional-services-v2.jpg"} alt="" loading="lazy" decoding="async" />
            </div>
            <blockquote className="ab-quote ab-pop" dir="auto">
              <p>
                &ldquo;Too many businesses are sold what is convenient for the vendor. We exist to change that, one client at
                a time.&rdquo;
              </p>
              <footer>OVEEQ founding principle</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="ab-vm" id="vision-mission" data-nav="dark">
        <div className="ds-container ab-vm__grid">
          <div className="ab-orb ab-pop" dir="auto">
            <h2 className="ab-eyebrow">Vision</h2>
            <p>
              Powering Saudi ambition through <span>world-class technology.</span>
            </p>
          </div>
          <div className="ab-orb ab-orb--blue ab-pop" dir="auto">
            <h2 className="ab-eyebrow">Mission</h2>
            <p>
              We exist to give Saudi businesses an <span>unrivaled technological advantage.</span> The right tools. The
              right infrastructure. Always.
            </p>
          </div>
        </div>
      </section>

      <section className="ab-principles" id="principles" data-nav="light">
        <div className="ds-container">
          <div className="ab-head" dir="auto">
            <p className="ab-eyebrow">Our principles</p>
            <h2 className="ab-title">
              What we stand for, <span>every single day.</span>
            </h2>
            <p>
              These are the operating principles behind every recommendation we make, every project we deliver and every
              relationship we build.
            </p>
          </div>
          <ul className="ab-grid">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title} className="ab-pop">
                <div className="ab-card" dir="auto">
                  <span className="ab-card__num" aria-hidden="true">0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ab-expect" id="expect" data-nav="light">
        <div className="ds-container">
          <div className="ab-head" dir="auto">
            <p className="ab-eyebrow">Our commitment</p>
            <h2 className="ab-title">
              What you can always <span>expect from us.</span>
            </h2>
          </div>
          <ol className="ab-path">
            {EXPECT.map((e, i) => (
              <li key={e.title}>
                <span className="ab-path__num" aria-hidden="true">{i + 1}</span>
                <div className="ab-path__pill ab-pop" dir="auto">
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
            <img src={IMG + "partners-our-commitment.jpg"} alt="" loading="lazy" decoding="async" />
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
