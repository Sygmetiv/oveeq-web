/**
 * Content types for technology pages. Everything here is plain data (strings, numbers, booleans,
 * hex colours, URLs and media objects) so it can be edited in files today and in Strapi later.
 * No JSX, components or functions in data. Icons and illustrations are string keys that the code
 * maps to components through its registries (components/technology/shared/icons.tsx, VendorArt, StepIllustrations).
 */
import type { IconKey } from "@/components/technology/shared/icons";
import type { StepIllustrationKey } from "@/components/technology/shared/StepIllustrations";
import type { VendorArtKey } from "@/components/technology/shared/VendorArt";
import type { ServiceArtKey } from "@/components/services/ServiceArt";

export type CategorySlug = "infrastructure" | "cybersecurity" | "software";
export type { IconKey, StepIllustrationKey, VendorArtKey, ServiceArtKey };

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
  /** Optional: colour of the small accent dots in the illustrations. Derived (hue-rotated) when absent; set only if the derived one looks wrong. */
  artAccent?: string;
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
  /** Illustration palette derived from the brand colour (see deriveTheme) */
  art?: ArtPalette;
  glowStrength?: number;
};

export type ArtPalette = {
  main: string;
  mainHi: string;
  deep: string;
  soft: string;
  tint: string;
  accent: string;
  /** Lighter variants for art on dark backgrounds */
  mainDark: string;
  deepDark: string;
  accentDark: string;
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
   * All categories (optional outside Software): 5 to 6 general questions. Answers stay plain (what we help with, how a review or migration works):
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


// ======================================================================================================
// Services: 3 pillars (category templates) and 17 services (sub-category templates).
// Plain data only, like the vendor types above. Text, icon keys, art keys, hex colours, images and links all live in
// content/services/*.ts; the templates in components/services/ only draw them.
// ======================================================================================================

export type PillarSlug = "hardware-infrastructure" | "professional-services" | "digital-solutions";
/** Which design language a pillar and its services use */
export type ServiceTemplate = "hardware" | "professional" | "digital";
/** The ids the old single Services page used for the pillars; kept on the hub teaser cards so old links still land */
export type PillarHubId = "hardware" | "professional" | "digital";

/** Hex colours beyond ThemeInput that the templates need (all #rrggbb). Light accents are never used for text. */
export type PillarColors = {
  /** Page background of the template */
  surface: string;
  /** Second surface: cards, alternate sections */
  surfaceAlt: string;
  /** Hairlines, grid and frames */
  line: string;
  /** Decorative accent (rules, ticks, dots, glows): never text */
  decor: string;
  /** Accent that may be used for small text on `surface` (checked for 4.5:1) */
  decorText: string;
};

export type ServiceHero = {
  eyebrow: string;
  headline: Headline;
  paragraph: string;
  /** Three items; labels and values are content, not computed */
  stats: { value: string; label: string }[];
  /** Optional row of pill chips under the buttons (the topics the page covers) */
  chips?: string[];
  /** Optional: turns the chips into icon tiles that jump to a section (same order as `chips`). `target` is a section id, `icon` a filled mini illustration. */
  chipLinks?: { icon: SupplyIconKey | "backup"; target: string }[];
};
export type ServiceCta = { tag: string; title: string; button: string };
export type Faq = { items: { question: string; answer: string }[]; verified: boolean };
export type ServiceSeo = { title: string; description: string };

// ---- Hardware & Infrastructure ("showroom") ----
/** A section head written in data: small label, title and an optional lead paragraph */
export type SectionHead = { label: string; title: string; paragraph?: string };
export type HardwarePillarBlocks = {
  kind: "hardware";
  /** "Rack elevation index": exactly 6 bays, each linking to one service of this pillar */
  rackIndex: SectionHead & { bays: { serviceSlug: string; bay: string }[] };
  /** "Specify, source, supply": 3 framed columns */
  specify: SectionHead & { columns: { title: string; text: string }[] };
  /** "From requirement to rack": 4 steps shown as rack-unit slots */
  path: SectionHead & { steps: { title: string; text: string }[] };
  /** "Technology we work with": logos come from `ServicePillar.relatedVendors` */
  technology: SectionHead;
};
export type HardwareServiceBlocks = {
  kind: "hardware";
  /** e.g. "HW-01" */
  code: string;
  appliesTo: string[];
  /** 5 to 6 rows */
  specs: { item: string; look: string; options: string[] }[];
  /** 5 to 6 plain questions */
  sizingQuestions: string[];
  /** 3 tiles, descriptive only */
  environments: { title: string; text: string }[];
  deliveryPath: { title: string; text: string }[];
};

// ---- Professional Services ("journey") ----
export type ProfessionalPillarBlocks = {
  kind: "professional";
  lineup: { label: string; title: string; paragraph: string };
  /** Four phases; each lists what the client does and what OVEEQ does, as short sentences */
  engagement: { label: string; title: string; paragraph: string; phases: { title: string; you: string[]; oveeq: string[] }[] };
  /** "Ways to work with us": 3 cards, no prices, durations or SLAs */
  engagementModels: { label: string; title: string; paragraph: string; models: { title: string; text: string }[] };
  faq: Faq;
  /** Optional hub layout (English only). Without it, or in another language, the standard category layout is used. */
  hub?: ProfessionalHub;
};
export type ProfessionalHub = {
  hero: { callouts: { icon: DeploySceneKey; label: string }[]; sceneLabel: string; floats: [string, string, string]; callback: string; whatsapp: string };
  services: { head: DeployHead; firstStepLabel: string; items: { slug: string; checks: [string, string, string]; firstStep: string }[] };
  lifecycle: { head: DeployHead; groups: { icon: DeploySceneKey; title: string; text: string; slugs: string[] }[]; note: string };
  /** One "best for" line per arrangement, in the order of `engagementModels.models` */
  bestFor: { label: string; lines: [string, string, string] };
  technology: DeployHead;
  sectors: { head: DeployHead; items: { scene: DeploySceneKey; title: string; text: string }[] };
  whyOveeq: { head: DeployHead; items: { icon: DeploySceneKey; title: string; text: string }[] };
  /** Shown after the four general questions (which stay at exactly four for the validator) */
  moreFaq: { question: string; answer: string }[];
  closing: { head: DeployHead; tag: string; callback: string; whatsapp: string; call: string; next: { head: string; steps: { title: string; text: string }[] } };
  explore: { head: DeployHead; items: { target: "hardware-infrastructure" | "digital-solutions" | "technology"; scene: DeploySceneKey; title: string; text: string }[] };
};
export type ProfessionalServiceBlocks = {
  kind: "professional";
  /** 2 short paragraphs */
  challenge: string[];
  approach: string;
  /** 4 phases, no durations */
  phases: { title: string; activities: string[]; output: string }[];
  deliverables: string[];
  needFromYou: string[];
  /** Qualitative only */
  outcomes: string[];
  /** Exactly 2 sibling service slugs */
  relatedServices: string[];
};

// ---- Digital Solutions ("product") ----
export type DigitalPillarBlocks = {
  kind: "digital";
  /** Section heads of the pillar page */
  heads: { bento: SectionHead; map: SectionHead; value: SectionHead; platforms: SectionHead };
  /** Bento mosaic: one entry per service; size picks the tile */
  bento: { serviceSlug: string; size: "wide" | "tall" | "square" }[];
  /** Integration map: hub label plus one node per service, positions as 0 to 100 */
  map: { hubLabel: string; nodes: { serviceSlug: string; x: number; y: number }[] };
  /** "What changes for you": 3 qualitative cards */
  valueCards: { icon: IconKey; title: string; text: string }[];
  /** Optional hub layout (English only). Without it, or in another language, the standard category layout is used. */
  hub?: DigitalHub;
};
export type DigitalHub = {
  hero: { sceneLabel: string; floats: [string, string, string, string, string]; metric: string };
  stack: { head: DeployHead; chips: { label: string; serviceSlug: string }[]; panelTitle: string; talk: string; summary: string; empty: string; viewLabel: string };
  explorer: { head: DeployHead; viewLabel: string; items: { serviceSlug: string; checks: [string, string, string] }[] };
  bento: { head: DeployHead; connectTitle: string; tiles: { icon: DeploySceneKey; title: string; text: string }[]; fit: { title: string; text: string } };
  brands: DeployHead;
  board: { head: DeployHead; getLabel: string; steps: { icon: DeploySceneKey; title: string; text: string; get: string }[] };
  faq: Faq;
  closing: { head: DeployHead; tag: string; callback: string; whatsapp: string; call: string; next: { head: string; steps: { title: string; text: string }[] } };
};
export type DigitalServiceBlocks = {
  kind: "digital";
  /** 3 to 4 scenarios */
  useCases: { title: string; story: string; chips: string[] }[];
  architecture: { inputs: string[]; platform: string; outputs: string[] };
  /** 4 to 6 items */
  capabilities: { title: string; text: string }[];
  integrations: string[];
  adoptionPath: { title: string; text: string }[];
};


// ---- IT Infrastructure Deployment page (optional, design-only addition to a Professional service; validators ignore it) ----
export type DeploySceneKey = "hero" | "quick" | "network" | "server" | "security" | "storage" | "cloud" | "comms" | "assess" | "architect" | "deploy" | "support" | "doc" | "design" | "tested" | "handover" | "schedule" | "care" | "government" | "education" | "healthcare" | "finance" | "hospitality" | "retail" | "manufacturing" | "reliability" | "growth" | "running-cost" | "shield" | "layers" | "team" | "reuse" | "vendor";
export type DeployHead = { title: string; /** Accent-coloured end of `title` */ highlight: string; paragraph?: string };
export type DeploymentPage = {
  hero: { /** Optional photo shown in place of the drawn hero scene */ image?: { src: string; alt: string; width: number; height: number }; callouts: { icon: DeploySceneKey; label: string }[]; callback: string; whatsapp: string; sceneLabel: string; /** Which drawn scene to show when there is no photo (default: the infrastructure scene) */ scene?: "cloud" | "cyber" | "collab" | "data" | "integration" };
  brands: DeployHead;
  why: { head: DeployHead; paragraphs: string[]; quick: { label: string; question: string; answer: string }; blocks: { icon: DeploySceneKey; title: string; text: string }[] };
  solutions: { head: DeployHead; items: { scene: DeploySceneKey; title: string; summary: string; checks: string[]; /** Slug of an existing service page; the card links only when it resolves */ link?: string }[] };
  approach: { head: DeployHead; steps: { icon: DeploySceneKey; title: string; text: string }[] };
  steps: { head: DeployHead; items: { title: string; text: string }[]; note: string };
  receive: { head: DeployHead; items: { icon: DeploySceneKey; title: string; text: string }[] };
  industries: { head: DeployHead; items: { scene: DeploySceneKey; title: string; text: string; tags: string[] }[] };
  whyOveeq: { head: DeployHead; items: { icon: DeploySceneKey; title: string; text: string }[] };
  closing: { head: DeployHead; tag: string; callback: string; whatsapp: string; call: string; next: { head: string; steps: { title: string; text: string }[] } };
  /** Five related service slugs (the validated `blocks.relatedServices` stays at two) */
  related: { head: DeployHead; slugs: string[] };
  /** The six questions shown on this page (the validated `faq` allows 3 to 4, so it keeps the first four for the standard layout and JSON-LD) */
  faq: Faq;
};

/** The one common template id of every Digital Solutions service page */
export type DsTemplate = "digital-solutions-service";
/** A situation on the "Where should we start?" board */
export type DsSituation = { situation: string; start: string; questions: string[]; get: string; /** The first step we would take */ first: string; /** Optional comparison text kept from the former comparison section */ note?: string; /** Optional path of an existing service page the situation points to */ link?: string };
export type DsPage = {
  template: DsTemplate;
  /** Three short labels for the floating oval cards beside the hero app window */
  floats: [string, string, string];
  /** "Choose your path": five paths shown on the metro track */
  paths: { head: DeployHead; items: { title: string; outcome: string; text: string }[] };
  /** "Where should we start?": five situations */
  situations: { head: DeployHead; rows: DsSituation[] };
  /** Optional filter chips for the coverage cards (pages with more than six items): labels, and the label index of each `deploy.solutions.items` entry */
  filters?: { labels: string[]; map: number[] };
  /** Optional small integration-map illustration in the quick-answer area: the systems around the integration layer (five labels) */
  integration?: { core: string; nodes: string[]; /** Further systems we connect, shown as small pills under the map */ tags: string[] };
};

export type ServicePillar = {
  slug: PillarSlug;
  order: number;
  /** Exactly as in the menu */
  name: string;
  template: ServiceTemplate;
  /** Id of the teaser card on the /services hub (old anchor) */
  hubId: PillarHubId;
  theme: ThemeInput;
  colors: PillarColors;
  icon: IconKey;
  /** Hero illustration (ServiceArt key) */
  art: ServiceArtKey;
  /** Pillar photo (hero and hub teaser) */
  image: Media;
  /** The existing pillar text; shown on the hub teaser */
  summary: string;
  /** Label of the pillar's call-to-action button (hub teaser and hero) */
  hubCta: string;
  hero: ServiceHero;
  cta: ServiceCta;
  /** Technology vendor slugs shown on the pillar page (TODO(client): confirm) */
  relatedVendors: string[];
  /** Template blocks: present once the template for this pillar is built */
  blocks?: HardwarePillarBlocks | ProfessionalPillarBlocks | DigitalPillarBlocks;
  seo: ServiceSeo;
  /** TODO(i18n): Arabic text overrides. Not translated yet. */
  ar?: DeepPartial<Omit<ServicePillar, "slug" | "order" | "template" | "hubId" | "theme" | "colors" | "icon" | "art" | "ar">>;
};

// ---- Composed service page (optional): problem, solution, proof, next step ----
/** Small filled icons for the "challenges" chips */
export type ChallengeIconKey = "ageing" | "capacity" | "recovery" | "backup" | "cost" | "wifi" | "visibility" | "gap" | "growth" | "remote" | "call" | "room" | "tools" | "branch" | "onboard" | "fleet" | "mismatch" | "lost" | "power" | "heat" | "tangle";
/** Small filled icons for the capability cards */
export type CapabilityIconKey = "rack" | "blade" | "virtual" | "shared-storage" | "file-backup" | "recovery" | "optimise" | "wireless" | "protection" | "design" | "managed" | "assess" | "sizing" | "policy" | "migrate" | "platform" | "install" | "integrate" | "select" | "imaging" | "deploy" | "refresh" | "labelling" | "monitor";
export type ContinuityIconKey = "backup" | "continuity" | "disaster" | "monitoring" | "failover" | "support";
export type SupplyIconKey = "servers" | "storage" | "datacentre" | "switching" | "wireless" | "security" | "cabling" | "firewall" | "appprotect" | "management" | "voice" | "meeting" | "headset" | "laptop" | "peripherals" | "specialist" | "power" | "cooling" | "cableplant";
export type OverviewArtKey = "servers-storage" | "networking" | "security" | "communication" | "workstations" | "power";
export type BenefitIconKey = "performance" | "cost" | "resilience" | "growth" | "security";
/** Large illustration of the featured benefit card */
export type BenefitFeatureKey = "continuity" | "network" | "calls" | "fleet";
export type ProcessIconKey = "assess" | "plan" | "procure" | "deploy";
export type ServicePageHead = { label?: string; /** The accent-coloured end of `title` (defaults to its last two or three words) */ highlight?: string; title: string; paragraph?: string };
/**
 * Optional section data for the composed service page (components/services/sections). Every part is optional:
 * a section renders only when its data exists, so each template can pick the sections it needs.
 */
export type ServicePage = {
  /**
   * Overview: heading with an accent phrase, an intro, four icon points, a filled illustration in an oval panel with floating pills,
   * an optional callout and a slim dark banner with a button. `lang` is the language of this text ("en" unless an `ar` block overrides it):
   * on /ar the section is hidden until Arabic text exists.
   */
  overview?: {
    lang?: "en" | "ar";
    heading: string;
    highlight: string;
    intro: string;
    points: { icon: IconKey; title: string; text: string }[];
    /** A picture for the oval panel (labels are part of the picture). Without it the drawn `illustration` and its `pills` are shown. */
    image?: { src: string; alt: string; width?: number; height?: number };
    illustration: OverviewArtKey;
    illustrationLabel: string;
    pills: string[];
    callout?: string;
    banner?: { tagline: string; cta: string };
  };
  challenges?: ServicePageHead & { items: { title: string; icon: ChallengeIconKey }[] };
  approach?: ServicePageHead & { steps: { title: string }[] };
  /** "Keep running when things fail": three cards (what it protects, what we do, how it is tested). No recovery-time promises. */
  continuity?: ServicePageHead & { items: { title: string; icon: ContinuityIconKey; protects: string; we: string; tested: string }[] };
  /** Three tall panels on a dark band, each with 4 to 5 items */
  supply?: ServicePageHead & { panels: { title: string; icon: SupplyIconKey; /** One sentence: what OVEEQ does in this area */ blurb?: string; /** Who needs it */ bestFor?: string; /** Pill link label */ cta?: string; items: string[] }[]; /** Optional slim strip under the panels (a fourth, smaller area) */ strip?: { title: string; icon: SupplyIconKey; blurb?: string; cta?: string; items: string[] } };
  capabilities?: ServicePageHead & { items: { title: string; text: string; icon: CapabilityIconKey }[]; /** "centered": rows of three, an incomplete last row is centred */ layout?: "centered" };
  /** Bento: the `featured` item is the large card. `promise` is the pill strip below. No figures. */
  benefits?: ServicePageHead & { items: { title: string; text: string; icon?: BenefitIconKey; featured?: boolean }[]; /** Illustration of the featured card (default: "continuity") */ featureArt?: BenefitFeatureKey; promise?: { text: string; cta: string } };
  /** Heading of the brand strip (the logos come from `relatedVendors`); `items` gives each brand its one line */
  brands?: ServicePageHead & {
    items?: {
      vendor: string;
      line: string;
      /** A brand without its own vendor page or logo file: shown as a text mark and linked to `linkVendor` */
      mark?: string;
      linkVendor?: string;
    }[];
    /** Tiles per row on desktop (default 3) */
    columns?: 3 | 4;
  };
  /** Heading of the process section. `steps` (with illustrations) wins over `blocks.deliveryPath`. */
  process?: ServicePageHead & { steps?: { title: string; text: string; icon: ProcessIconKey }[] };
  related?: ServicePageHead & { slugs: string[] };
  /** Optional case-study strip: renders only when `items` exist. TODO(client): real project data. */
  projects?: ServicePageHead & { items: { title: string; text: string }[] };
  /** Heading of the FAQ section (the questions come from `faq`) */
  faq?: ServicePageHead;
  /** Labels of the closing banner's three contact pills */
  contact?: { call: string; whatsapp: string; quote: string };
};

export type Service = {
  slug: string;
  pillarSlug: PillarSlug;
  order: number;
  /** Exactly as in the menu */
  name: string;
  /** The old anchor id on /services (e.g. "svc-networking"); the hub maps it to this service's page */
  legacyId: string;
  icon: IconKey;
  art: ServiceArtKey;
  /** Optional larger hero scene (a ServiceArt key); `art` stays the small card illustration */
  heroArt?: ServiceArtKey;
  /** The existing card text: the base copy for this service */
  summary: string;
  hero: ServiceHero;
  /** Technology vendor slugs (TODO(client): confirm) */
  relatedVendors: string[];
  blocks?: HardwareServiceBlocks | ProfessionalServiceBlocks | DigitalServiceBlocks;
  /** Optional composed-page sections (see ServicePage) */
  page?: ServicePage;
  /** Optional Digital Solutions workspace page data (English only); the shared text lives in `deploy`, this adds the template-specific parts */
  ds?: DsPage;
  /** Optional dedicated layout data for the IT Infrastructure Deployment page (English only; /ar keeps the standard layout) */
  deploy?: DeploymentPage;
  /** 3 to 4 items. JSON-LD (FAQPage) is only written when `verified` is true. */
  faq?: Faq;
  cta: ServiceCta;
  seo: ServiceSeo;
  /** TODO(i18n): Arabic text overrides. Not translated yet. */
  ar?: DeepPartial<Omit<Service, "slug" | "pillarSlug" | "order" | "legacyId" | "icon" | "art" | "heroArt" | "ar">>;
};

/** What menus, pagers and the sitemap need */
export type ServiceSummary = Pick<Service, "slug" | "pillarSlug" | "order" | "name" | "icon" | "art" | "summary" | "legacyId">;
