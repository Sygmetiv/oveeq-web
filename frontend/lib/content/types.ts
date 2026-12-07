/**
 * Content types for technology pages. Everything here is plain data (strings, numbers, booleans,
 * hex colours, URLs and media objects) so it can be edited in files today and in Strapi later.
 * No JSX, components or functions in data. Icons and illustrations are string keys that the code
 * maps to components through its registries (components/technology/shared/icons.tsx, VendorArt, StepIllustrations).
 */
import type { IconKey } from "@/components/technology/shared/icons";
import type { StepIllustrationKey } from "@/components/technology/shared/StepIllustrations";
import type { VendorArtKey } from "@/components/technology/shared/VendorArt";

export type CategorySlug = "infrastructure" | "cybersecurity" | "software";
export type { IconKey, StepIllustrationKey, VendorArtKey };

/** Image or file: a path today, a Strapi media URL later. `alt` is empty only for decorative images. */
export type Media = { src: string; alt: string; width?: number; height?: number };
/** A photo, or a shared illustration referenced by key (decorative) */
export type MediaOrArt = Media | { art: VendorArtKey };

export type Item = { icon: IconKey; name: string; desc: string };
export type Step = { icon: IconKey; name: string; desc: string };

export type Category = {
  slug: CategorySlug;
  /** Name exactly as in the menu / partners page */
  name: string;
  /** Services-page pillar variant: light ("pillar") or dark ("pillar pillar-navy") */
  variant: "light" | "navy";
  image: { src: string; alt: string };
  hero: { title: string; accent: string; sub: string };
  landscape: { eyebrow: string; title: string; accent: string; body: string };
  pillar: { title: string; accent: string; desc: string; items: Item[] };
  /** Category-specific way of working (process steps section) */
  process: { eyebrow: string; title: string; accent: string; body: string; steps: Step[] };
  seo: { title: string; description: string };
  /**
   * Optional category-page copy that is not in the shared blocks above (hero cards, stat labels, the band under the hero,
   * the "how we deliver" heading and the closing call to action). Used by the Cybersecurity category page.
   */
  extras?: {
    /** Floating glass cards over the hero media (up to 4, shown on wider screens) */
    cards: { label: string; value: string; live?: boolean }[];
    /** Labels for the three hero stats; the first is the vendor count, the second the pillar item count */
    stats: { brands: string; domains: string; third: { value: string; label: string } };
    /** Slim band directly below the hero */
    strip?: { title: string; text: string };
    deliver: { eyebrow: string; title: string; accent: string };
    cta: { tag: string; title: string };
  };
};

/** The four colours an editor provides. Everything else is derived (see theme.ts) unless overridden. */
export type ThemeInput = {
  /** Brand colour read from the logo as displayed */
  accent: string;
  /** Lighter tint of the same hue */
  accentLight: string;
  /** Deep saturated shade of the hue for hero and dark sections */
  deep: string;
  /** Accent for low-opacity glows on dark sections */
  glow: string;
  // Optional overrides: set only when the derived value is not good enough.
  tint?: string;
  ink?: string;
  inkOnDark?: string;
  btnFrom?: string;
  btnTo?: string;
  onAccent?: string;
  /** Hero glow opacity in % */
  glowStrength?: number;
};

/** The full set of theme variables used by the CSS (see VendorThemeProvider) */
export type VendorTheme = {
  accent: string;
  accentLight: string;
  accentDeep: string;
  glow: string;
  tint: string;
  ink: string;
  inkOnDark: string;
  btnFrom: string;
  btnTo: string;
  onAccent: string;
  glowStrength?: number;
};

export type VendorLogo = {
  src: string;
  /** Light-on-dark logo file, used on the dark hero when present */
  darkSrc?: string;
  alt: string;
  /** "white" shows a monochrome white version (CSS filter) for dark or low-contrast logos */
  treatment: "original" | "white";
};

/** Headline in three parts so the highlighted phrase can sit anywhere; it never wraps or splits */
export type Headline = { before?: string; highlight: string; after?: string };

export type SectionText = { eyebrow: string; headline: string; highlight: string; paragraph: string };

/** Software & Platforms only: the group a vendor belongs to, used by the category page filter */
export type SoftwareArea = "productivity" | "virtualisation" | "backup" | "open-source" | "creative" | "communications";

/** What lists, menus, the sitemap, the pager and the logo grid need */
export type VendorSummary = {
  slug: string;
  category: CategorySlug;
  order: number;
  name: string;
  logo: VendorLogo;
  theme?: ThemeInput;
  /** Software & Platforms only (required there): drives the area filter on the category page */
  area?: SoftwareArea;
};

/** The six security domains shown on Cybersecurity vendor pages */
export type CoverageDomain = "network" | "endpoint" | "cloud" | "identity" | "email" | "data";
/** How strongly a vendor covers a domain. Shown with a text label as well as light/dim styling, never colour alone. */
export type CoverageLevel = "core" | "supported" | "not-offered";

export type Vendor = VendorSummary & {
  hero: {
    eyebrow: string;
    headline: Headline;
    paragraph: string;
    /** Three items. The labels and values are content, not computed. */
    stats: { value: string; label: string }[];
  };
  intro?: SectionText & {
    benefits: { icon: IconKey; title: string; text: string }[];
    /** Optional: without an image a vendor-tinted placeholder panel is shown */
    image?: Media;
    pills: string[];
  };
  productFamilies?: {
    slug: string;
    title: string;
    text: string;
    icon: IconKey;
    /** Platform names, shown as a short bullet list */
    tags: string[];
    image?: MediaOrArt;
  }[];
  featuredPlatforms?: SectionText & {
    items: { kind: string; name: string; text: string[]; image?: MediaOrArt; topic: string; cta?: string; verified: boolean }[];
  };
  whyUs?: SectionText & { cards: { icon: IconKey; title: string; text: string; featured?: boolean }[] };
  process?: SectionText & { steps: { number: number; title: string; text: string; illustration: StepIllustrationKey }[]; note: string };
  /** Cybersecurity only: exactly one entry per domain (six in all) */
  coverage?: { domain: CoverageDomain; icon: IconKey; label: string; level: CoverageLevel }[];
  /** Cybersecurity only: 3 to 4 common threats, the control that helps address each, and one plain sentence */
  threatMap?: SectionText & { items: { threat: string; control: string; text: string }[] };
  /**
   * Software only: 3 to 4 general questions. Answers stay plain (what we help with, how a review or migration works):
   * no promises, prices or timelines. JSON-LD (FAQPage) is only written when `verified` is true, i.e. the client approved every answer.
   */
  faq?: SectionText & { items: { question: string; answer: string }[]; verified: boolean };
  cta?: { tag: string; title: string };
  seo: { title: string; description: string };
  /**
   * TEMPORARY: copy for the generic sections that vendors without full content still use
   * (overview, families, why, how we deliver). Removed once every Infrastructure vendor has full content.
   */
  generic?: {
    tagline: string;
    overview: string;
    capabilities: string[];
    items: Item[];
    why: { title: string; desc: string }[];
    approach: string;
  };
  /** TODO(i18n): Arabic text overrides, same shape as the English text. Not translated yet. */
  ar?: DeepPartial<Omit<Vendor, "slug" | "category" | "order" | "logo" | "theme" | "ar">>;
};

export type DeepPartial<T> = T extends (infer U)[] ? DeepPartial<U>[] : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;
