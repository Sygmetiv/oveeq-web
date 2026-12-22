import { noBreak } from "@/components/technology/shared/nobreak";
import PageHero from "@/components/technology/shared/PageHero";
import ServiceArt, { type ServiceArtKey } from "@/components/services/ServiceArt";
import type { ServiceHero as HeroData, ServiceTemplate } from "@/lib/content/types";
import PillButton from "@/components/technology/shared/PillButton";
import { SvButton } from "./Shell";
import SectionArt from "../sections/SectionArt";
import { CONTINUITY_ICONS, SUPPLY_ICONS } from "../art/SectionIcons";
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
  back,
  chipsAria,
  tone,
}: {
  template: ServiceTemplate;
  hero: HeroData;
  art: ServiceArtKey;
  primary: { href: string; label: ReactNode };
  /** Second pill (an in-page link on category pages) */
  secondary?: { href: string; label: ReactNode };
  /** Back pill to the parent category, after the primary pill: the same pill as the Technology vendor hero's "← Infrastructure" */
  back?: { href: string; label: ReactNode };
  /** aria-label of the chip row */
  chipsAria?: string;
  /** Override the tone (default: dark for Digital, light otherwise) */
  tone?: "dark" | "light";
}) {
  const dark = tone ? tone === "dark" : template === "digital";
  const h = hero.headline;
  return (
    <PageHero
      tone={dark ? "dark" : "light"}
      calm
      eyebrow={hero.eyebrow}
      titleBefore={h.before}
      highlight={h.highlight}
      titleAfter={h.after}
      sub={noBreak(hero.paragraph)}
      actions={
        <>
          <SvButton href={primary.href}>{primary.label}</SvButton>
          {secondary && <SvButton href={secondary.href} secondary arrow={false}>{secondary.label}</SvButton>}
          {back && (
            <PillButton href={back.href} variant={dark ? "ghost" : "outline"} className="sv-btn sv-btn-2 sv-back-pill">
              <span><span className="sv-back-arrow" aria-hidden="true">←</span> {back.label}</span>
            </PillButton>
          )}
        </>
      }
      below={
        hero.chips?.length && hero.chipLinks?.length === hero.chips.length ? (
          <ul className="sv-tiles" aria-label={chipsAria}>
            {hero.chips.map((c, i) => {
              const l = hero.chipLinks![i];
              return (
                <li key={c}>
                  <a className="sv-tile" href={`#${l.target}`}>
                    <SectionArt className="sv-tile-ico" icon={l.icon === "backup" ? CONTINUITY_ICONS.backup : SUPPLY_ICONS[l.icon]} viewBox="0 0 160 130" />
                    <span>{c}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        ) : hero.chips?.length ? (
          <ul className="sv-hero-chips" aria-label={chipsAria}>{hero.chips.map((c) => <li key={c}>{c}</li>)}</ul>
        ) : undefined
      }
      stats={hero.stats}
      media={<ServiceArt name={art} className="sv-hero-art" dark={dark} />}
    />
  );
}
