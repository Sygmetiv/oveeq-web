import Button from "@/components/ui/Button";
import type { Locale } from "@/lib/i18n";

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
        <h1 className="home-hero__title" id="home-hero-title" dir="auto">
          <span className="home-hero__title-white">Enterprise Technology.</span>
          <span className="home-hero__title-blue">Precisely Engineered</span>
          <span className="home-hero__title-white">for Saudi Arabia.</span>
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
      </div>
    </section>
  );
}
