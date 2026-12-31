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
  read: "M3 10l9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 10l9 6 9-6",
  listen: "M4 15v-3a8 8 0 0 1 16 0v3M4 15a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2zM20 15a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2z",
  honest: "M12 3l8 3v6c0 4.500-3.200 7.800-8 9-4.800-1.200-8-4.500-8-9V6zM8.500 12l2.500 2.500 4.500-5",
  pin: "M12 21s7-6.200 7-12a7 7 0 0 0-14 0c0 5.800 7 12 7 12zM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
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

/* Live Google map, the "Embed a map" link for the OVEEQ Technologies place (pin on the office). */
const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3625.539352525914!2d46.72709637609826!3d24.673979452692212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f057945c4ef77%3A0xa47e3c907fd787da!2sOVEEQ%20Technologies!5e0!3m2!1sen!2sin!4v1798715410434!5m2!1sen!2sin";

const STEP_ICONS = [ICONS.read, ICONS.listen, ICONS.honest];

function Svg({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** Decorative glass chat bubbles, drawn for this page */
function ChatArt() {
  return (
    <svg className="ct-art" viewBox="0 0 320 260" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ct-solid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5ca0ff" />
          <stop offset="0.55" stopColor="#0055ee" />
          <stop offset="1" stopColor="#001c66" />
        </linearGradient>
        <linearGradient id="ct-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#9cc4ff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="240" rx="100" ry="10" fill="#0066ff" opacity="0.25" />
      <g className="ct-art__back">
        <path d="M122 28h122a40 40 0 0 1 40 40v54a40 40 0 0 1-40 40h-6l6 34-44-34h-78a40 40 0 0 1-40-40V68a40 40 0 0 1 40-40z" fill="url(#ct-solid)" />
      </g>
      <g className="ct-art__front">
        <path d="M70 80h116a38 38 0 0 1 38 38v44a38 38 0 0 1-38 38h-70l-46 34 8-35a38 38 0 0 1-46-37v-44a38 38 0 0 1 38-38z" fill="url(#ct-glass)" stroke="#cfe0ff" strokeOpacity="0.75" strokeWidth="1.5" />
        <circle cx="90" cy="140" r="10" fill="#fff" />
        <circle cx="128" cy="140" r="10" fill="#fff" opacity="0.75" />
        <circle cx="166" cy="140" r="10" fill="#fff" opacity="0.5" />
      </g>
    </svg>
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
        </div>
      </section>

      <section className="ct-main" data-nav="light">
        <div className="ds-container">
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

      <section className="ct-request" id="message" data-nav="dark">
        <div className="ds-container">
          <div className="ct-card">
            <div className="ct-card__side" dir="auto">
              <h2>
                Send us <span>a message.</span>
              </h2>
              <p>Tell us what you need. A real person will follow up.</p>
              <ChatArt />
            </div>
            <div className="ct-form">
              <ContactForm />
            </div>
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
              <li key={s.title} dir="auto">
                <span className="ct-steps__icon">
                  <Svg d={STEP_ICONS[i % STEP_ICONS.length]} />
                  <span className="ct-steps__num" aria-hidden="true">{i + 1}</span>
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ct-location" id="location" data-nav="light">
        <div className="ds-container">
          <div className="ct-head" dir="auto">
            <p className="ct-eyebrow">Find us</p>
            <h2 className="ct-title">
              {a.district.replace(" District", "")}, <span>{a.city}.</span>
            </h2>
          </div>
          <div className="ct-find">
            <iframe
              className="ct-find__map"
              src={MAP_SRC}
              title="Google map of the OVEEQ Technologies office in Al Malaz, Riyadh"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="ct-find__info" dir="auto">
              <h3>OVEEQ Technologies</h3>
              <div className="ct-find__row">
                <span className="ct-find__icon"><Svg d={ICONS.pin} /></span>
                <address>
                  {a.building}, {a.street}, {a.district}, {a.city}, {a.country}
                </address>
              </div>
              <div className="ct-find__actions">
                <Button href={CONTACT.directionsHref} variant="primary" target="_blank" rel="noopener noreferrer">
                  Get directions
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
