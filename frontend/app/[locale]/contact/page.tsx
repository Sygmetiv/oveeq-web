import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import PageShell from "@/components/layout/PageShell";
import Button from "@/components/ui/Button";
import ProcessSteps from "@/components/ui/ProcessSteps";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Locale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import { CONTACT } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata("contact", locale as Locale);
}

/** New draft copy: reviewed by the owner before launch */
const NEXT_STEPS = [
  { title: "We read your message", text: "A real person from our team reads what you send." },
  { title: "We listen first", text: "No pitch until we understand your situation and what you actually need." },
  { title: "We tell you honestly", text: "If we are the right fit, we agree the next step. If not, we say so." },
];

export default async function ContactPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const a = CONTACT.address;
  return (
    <PageShell page="contact" locale={locale}>
      <section className="ds-hero ds-hero--light" data-nav="light" style={{ paddingBottom: "var(--ds-section)" }}>
        <div className="ds-container">
          <div className="ds-contact">
            <div>
              <p className="ds-eyebrow">Contact</p>
              <h1 className="ds-h1">
                Let&apos;s <span className="ds-accent">talk.</span>
              </h1>
              <p className="ds-lede">Tell us about your project. A real person from our team will follow up.</p>
              <ul className="ds-contact-list">
                <li>
                  <a href={CONTACT.phoneHref}>
                    <small>Call</small>
                    <strong><bdi dir="ltr">{CONTACT.phoneLabel}</bdi></strong>
                  </a>
                </li>
                <li>
                  <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">
                    <small>WhatsApp</small>
                    <strong><bdi dir="ltr">{CONTACT.phoneLabel}</bdi></strong>
                  </a>
                </li>
                <li>
                  <a href={CONTACT.emailHref}>
                    <small>Email</small>
                    <strong>{CONTACT.emailLabel}</strong>
                  </a>
                </li>
              </ul>
            </div>
            <div className="ds-form-card">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Section tone="light">
        <SectionHeading eyebrow="What happens next" title="After you" accent="get in touch." />
        <ProcessSteps steps={NEXT_STEPS} />
      </Section>

      <Section tone="pale" id="location">
        <div className="ds-location">
          <div>
            <p className="ds-eyebrow">Find us</p>
            <h2 className="ds-h2">
              {a.district.replace(" District", "")}, <span className="ds-accent">{a.city}.</span>
            </h2>
            <address className="ds-address">
              {a.building}, {a.street},<br />
              {a.district}, {a.city},<br />
              {a.country}
            </address>
            <div className="ds-actions">
              <Button href={CONTACT.directionsHref} variant="secondary" target="_blank" rel="noopener noreferrer">
                Get directions
              </Button>
            </div>
          </div>
          <figure className="ds-location__map">
            <img
              src="/assets/images/map-riyadh-almalaz.webp"
              width={1800}
              height={809}
              alt="Map of Al Malaz district, Riyadh, showing the streets and landmarks around the OVEEQ Technologies office, with a pin marking Adam Ibn Rabiah Street"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </Section>
    </PageShell>
  );
}
