import { noBreak } from "@/components/technology/shared/nobreak";
import PageHero from "@/components/technology/shared/PageHero";
import ServiceArt, { type ServiceArtKey } from "@/components/services/ServiceArt";
import type { ServiceHero as HeroData, ServiceTemplate } from "@/lib/content/types";
import { SvButton } from "./Shell";
import type { ReactNode } from "react";

/**
 * The hero of every Services page: the shared PageHero (same size, container and type scale as the Technology pages).
 * Hardware and Professional use the light tone, Digital the dark tone. Two short buttons that stack full width on phones.
 */
export default function ServiceHero({
  template,
  hero,
  art,
  primary,
  secondary,
}: {
  template: ServiceTemplate;
  hero: HeroData;
  art: ServiceArtKey;
  primary: { href: string; label: ReactNode };
  secondary: { href: string; label: ReactNode };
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
          <SvButton template={template} href={primary.href}>{primary.label}</SvButton>
          <SvButton template={template} href={secondary.href} secondary arrow={false}>{secondary.label}</SvButton>
        </>
      }
      stats={hero.stats}
      media={<ServiceArt name={art} className="sv-hero-art" />}
    />
  );
}
