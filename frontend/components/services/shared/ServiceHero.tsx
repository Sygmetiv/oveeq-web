import { noBreak } from "@/components/technology/shared/nobreak";
import PageHero from "@/components/technology/shared/PageHero";
import ServiceArt, { type ServiceArtKey } from "@/components/services/ServiceArt";
import type { ServiceHero as HeroData, ServiceTemplate } from "@/lib/content/types";
import { SvButton } from "./Shell";
import type { ReactNode } from "react";

/**
 * The hero of every Services page: the shared PageHero (same size, container and type scale as the Technology pages).
 * Hardware and Professional use the light tone (pale, tinted), Digital the dark tone. Pill buttons that stack full width on phones.
 */
export default function ServiceHero({
  template,
  hero,
  art,
  primary,
  secondary,
  crumbs,
  chipsAria,
}: {
  template: ServiceTemplate;
  hero: HeroData;
  art: ServiceArtKey;
  primary: { href: string; label: ReactNode };
  secondary: { href: string; label: ReactNode };
  /** Breadcrumb row above the eyebrow (a Breadcrumb element) */
  crumbs?: ReactNode;
  /** aria-label of the chip row */
  chipsAria?: string;
}) {
  const h = hero.headline;
  return (
    <PageHero
      tone={template === "digital" ? "dark" : "light"}
      calm
      eyebrow={hero.eyebrow}
      titleBefore={h.before}
      highlight={h.highlight}
      titleAfter={h.after}
      sub={noBreak(hero.paragraph)}
      actions={
        <>
          <SvButton href={primary.href}>{primary.label}</SvButton>
          <SvButton href={secondary.href} secondary arrow={false}>{secondary.label}</SvButton>
        </>
      }
      crumbs={crumbs}
      below={hero.chips?.length ? <ul className="sv-hero-chips" aria-label={chipsAria}>{hero.chips.map((c) => <li key={c}>{c}</li>)}</ul> : undefined}
      stats={hero.stats}
      media={<ServiceArt name={art} className="sv-hero-art" dark={template === "digital"} />}
    />
  );
}
