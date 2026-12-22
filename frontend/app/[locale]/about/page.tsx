import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ClosingCta from "@/components/ui/ClosingCta";
import Hero from "@/components/ui/Hero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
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

export default async function AboutPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const l = (p: string) => `/${locale}${p}`;
  return (
    <PageShell page="about" locale={locale}>
      <Hero
        tone="dark"
        eyebrow="About OVEEQ"
        title="A Saudi technology company,"
        accent="on your side."
        lede="We are a Saudi technology company built on one conviction: businesses here deserve a technology partner genuinely on their side, vendor-independent and deeply capable."
        mediaBelow
        media={
          <img
            src="/assets/images/riyadh-location-collage-v2.jpg"
            width={2400}
            height={543}
            alt="Riyadh skyline silhouetted against a dramatic sunset, with the Kingdom Centre Tower at the horizon"
            fetchPriority="high"
          />
        }
      />

      <Section tone="light" id="story">
        <div className="ds-split ds-split--wide">
          <div>
            <SectionHeading eyebrow="Our story" title="Where OVEEQ" accent="comes from." />
            <div className="ds-prose">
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
          </div>
          <div style={{ display: "grid", gap: "var(--ds-space-5)" }}>
            <blockquote className="ds-quote">
              <p>
                &ldquo;Too many businesses are sold what is convenient for the vendor. We exist to change that, one client at a
                time.&rdquo;
              </p>
              <footer>OVEEQ founding principle</footer>
            </blockquote>
            <figure className="ds-split__media">
              <img
                src="/assets/images/riyadh-kafd-metro.jpg"
                width={1800}
                height={610}
                alt="OVEEQ professional interacting with a holographic customer service and support interface, representing our client-first approach"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </div>
      </Section>

      <Section tone="dark" id="vision-mission">
        <div className="ds-vm">
          <div>
            <p className="ds-eyebrow">Vision</p>
            <p>
              Powering Saudi ambition through <span className="ds-accent">world-class technology.</span>
            </p>
          </div>
          <div>
            <p className="ds-eyebrow">Mission</p>
            <p>
              We exist to give Saudi businesses an <span className="ds-accent">unrivaled technological advantage.</span> The
              right tools. The right infrastructure. Always.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="pale" id="principles">
        <SectionHeading
          eyebrow="Our principles"
          title="What we stand for,"
          accent="every single day."
          lede="These are the operating principles behind every recommendation we make, every project we deliver and every relationship we build."
        />
        <div className="ds-grid ds-grid--3 ds-principles">
          {PRINCIPLES.map((p) => (
            <Card key={p.title} title={p.title}>
              <p>{p.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="light" id="expect">
        <SectionHeading eyebrow="Our commitment" title="What you can always" accent="expect from us." />
        <ol className="ds-timeline">
          {EXPECT.map((e) => (
            <li key={e.title}>
              <h3 className="ds-h3">{e.title}</h3>
              <p>{e.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <ClosingCta title="Ready to work with a partner" accent="who's actually on your side?">
        <Button href={l("/contact")} variant="primary">Start the conversation</Button>
        <Button href={l("/services")} variant="on-dark">View services</Button>
      </ClosingCta>
    </PageShell>
  );
}
