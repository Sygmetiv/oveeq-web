import Button from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n";

/* Sizes are per logo so they look optically equal. Fortinet and Palo Alto files are icon-only, so they get a text name. */
const LOGOS = [
  { file: "dell", name: "Dell", h: 40 },
  { file: "cisco", name: "Cisco", h: 30 },
  { file: "microsoft", name: "Microsoft", h: 26 },
  { file: "fortinet", name: "Fortinet", h: 24, label: true },
  { file: "paloaltonetworks", name: "Palo Alto Networks", h: 26, label: true },
  { file: "vmware", name: "VMware", h: 22 },
];

export default function HomeHero({ locale }: { locale: Locale }) {
  const l = (path: string) => `/${locale}${path}`;
  return (
    <section className="home-hero" id="home" data-nav="dark" aria-labelledby="home-hero-title">
      {/* Decorative background photo. Tablets and phones get a crop around the two hands (the full picture is wide and mostly empty). */}
      <picture className="home-hero__bg">
        <source media="(max-width: 1024px)" srcSet="/assets/images/home-hero-bg-portrait.jpg" />
        <img src="/assets/images/home-hero-bg.jpg" alt="" width={1600} height={900} fetchPriority="high" decoding="async" />
      </picture>

      <div className="ds-container home-hero__inner">
        <a className="home-hero__badge" href={l("/services/professional-services/cyber-consulting")}>
          <span className="home-hero__chip">Cybersecurity</span>
          <span dir="auto">
            NCA compliance consulting for Saudi organisations <span className="home-hero__arrow" aria-hidden="true">→</span>
          </span>
        </a>

        <h1 className="home-hero__title" id="home-hero-title" dir="auto">
          <span className="home-hero__title-soft">Enterprise technology.</span>{" "}
          <span className="home-hero__title-strong">Engineered for Saudi Arabia.</span>
        </h1>

        <p className="home-hero__lede" dir="auto">
          Hardware, professional services and digital solutions from one vendor-independent team in Riyadh. We design, deploy and
          support what fits your business.
        </p>

        <div className="home-hero__actions">
          <Button href={l("/contact")} variant="primary">
            <span dir="auto">
              Talk to an expert <span className="home-hero__arrow" aria-hidden="true">→</span>
            </span>
          </Button>
          <Button href={l("/services")} variant="on-dark">
            Explore our services
          </Button>
        </div>

        <div className="home-hero__partners">
          <p className="home-hero__partners-label">Technologies we work with</p>
          <ul className="home-hero__logos">
            {LOGOS.map((logo) => (
              <li key={logo.file} dir="ltr">
                <img src={`/assets/logos/partners/${logo.file}.svg`} alt={logo.label ? "" : logo.name} style={{ height: logo.h }} />
                {logo.label && <span>{logo.name}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
