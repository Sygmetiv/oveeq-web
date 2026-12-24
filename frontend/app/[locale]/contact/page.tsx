import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import PageShell from "@/components/layout/PageShell";
import Button from "@/components/ui/Button";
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

const ICONS = {
  call: "M6 3h4l2 5-2.500 1.500a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z",
  chat: "M21 11.500a8.500 8.500 0 0 1-12.600 7.400L3 21l2.100-5.400A8.500 8.500 0 1 1 21 11.500zM8.500 11.500h.01M12 11.500h.01M15.500 11.500h.01",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
};

function Icon({ d }: { d: string }) {
  return (
    <span className="ct-way__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}

export default async function ContactPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const a = CONTACT.address;
  return (
    <PageShell page="contact" locale={locale}>
      <section className="ct-hero" data-nav="dark">
        <div className="ds-container">
          <div dir="auto">
            <p className="ct-eyebrow">Contact</p>
            <h1 className="ct-hero__title">
              Let&apos;s <span>talk.</span>
            </h1>
            <p className="ct-hero__lede">Tell us about your project. A real person from our team will follow up.</p>
          </div>
          <ul className="ct-ways">
            <li>
              <a href={CONTACT.phoneHref}>
                <Icon d={ICONS.call} />
                <span>
                  <small>Call</small>
                  <strong><bdi dir="ltr">{CONTACT.phoneLabel}</bdi></strong>
                </span>
              </a>
            </li>
            <li>
              <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">
                <Icon d={ICONS.chat} />
                <span>
                  <small>WhatsApp</small>
                  <strong><bdi dir="ltr">{CONTACT.phoneLabel}</bdi></strong>
                </span>
              </a>
            </li>
            <li>
              <a href={CONTACT.emailHref}>
                <Icon d={ICONS.mail} />
                <span>
                  <small>Email</small>
                  <strong>{CONTACT.emailLabel}</strong>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="ct-main" data-nav="light">
        <div className="ds-container ct-main__grid">
          <div className="ct-photo ct-pop" aria-hidden="true">
            <img src="/assets/images/contact-support-oval.webp" alt="" decoding="async" />
          </div>
          <div className="ct-form">
            <h2 className="ct-title" dir="auto">
              Send us <span>a message.</span>
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="ct-next" data-nav="light">
        <div className="ds-container">
          <div className="ct-head" dir="auto">
            <p className="ct-eyebrow">What happens next</p>
            <h2 className="ct-title">
              After you <span>get in touch.</span>
            </h2>
          </div>
          <ol className="ct-steps">
            {NEXT_STEPS.map((s, i) => (
              <li key={s.title} className="ct-pop" dir="auto">
                <span className="ct-steps__num" aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ct-location" id="location" data-nav="light">
        <div className="ds-container ct-location__grid">
          <div className="ct-location__card" dir="auto">
            <p className="ct-eyebrow">Find us</p>
            <h2 className="ct-title">
              {a.district.replace(" District", "")}, <span>{a.city}.</span>
            </h2>
            <address>
              {a.building}, {a.street},<br />
              {a.district}, {a.city},<br />
              {a.country}
            </address>
            <Button href={CONTACT.directionsHref} variant="white" target="_blank" rel="noopener noreferrer">
              Get directions
            </Button>
          </div>
          <figure className="ct-map ct-pop">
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
      </section>
    </PageShell>
  );
}
