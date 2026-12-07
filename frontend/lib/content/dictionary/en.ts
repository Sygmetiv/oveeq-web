/** UI text that is not vendor content: labels, section headings shared by every vendor, aria text. `{vendor}` / `{category}` are filled in by format(). */
export const en = {
  hero: {
    talkAbout: "Talk to us about {vendor}",
    /** Short label used on phones instead of talkAbout */
    talkShort: "Talk to us",
    back: { infrastructure: "Infrastructure", cybersecurity: "Back to Cybersecurity", software: "Back to Software & Platforms" },
  },
  categoryHero: { eyebrow: "Technology Landscape", viewVendors: "View our vendors", talk: "Talk to us" },
  families: {
    eyebrow: "Product families",
    title: "What we do with",
    lead: "The product areas we specify, deploy and support.",
    cta: "Talk to an expert",
  },
  platforms: { cta: "Request a quote" },
  // Cybersecurity vendor template (UI text only; the content is in content/vendors/<slug>.ts)
  cyber: {
    coverage: {
      aria: "{vendor} coverage across six security domains",
      legendTitle: "Coverage key",
      level: { core: "Core", supported: "Supported", "not-offered": "Not offered" },
      levelHint: { core: "A main product area", supported: "Offered, not a main area", "not-offered": "Not part of the portfolio" },
    },
    capabilities: { featured: "Featured", cta: "Talk to an expert" },
    threats: { listAria: "Common threats", threat: "Threat", control: "Control" },
    why: { listAria: "Reasons to work with us" },
    lifecycle: { aria: "Security lifecycle: assess, design, deploy, monitor and support" },
    platforms: { placeholder: "Placeholder" },
    /** Console chrome: short section names for the side rail, status captions, closing alert strip */
    rail: { aria: "Page sections", coverage: "Coverage", capabilities: "Capabilities", threats: "Threat map", why: "Why OVEEQ", lifecycle: "Lifecycle", platforms: "Platforms", vendors: "Vendors", overview: "Overview", deliver: "Delivery" },
    hud: { status: "System status" },
    status: { active: "Active" },
    alert: { status: "Ready to assess your environment" },
    pillar: { cta: "Get a quote" },
  },
  // Software & Platforms template (UI text only; the content is in content/vendors/<slug>.ts and content/categories.ts)
  software: {
    tabs: { aria: "Page sections", overview: "Overview", areas: "Areas", roadmap: "Roadmap", why: "Why us", platforms: "Platforms", faq: "FAQ", vendors: "Vendors" },
    areaNames: { productivity: "Productivity", virtualisation: "Virtualisation", backup: "Backup", "open-source": "Open source", creative: "Creative", communications: "Communications" },
    glance: { title: "{vendor} at a glance", area: "Area", areas: "Platform areas", steps: "Roadmap steps", aria: "{vendor} summary" },
    tour: { aria: "{vendor} platform areas", windowTitle: "Platform areas", cta: "Talk to an expert" },
    roadmap: { aria: "Roadmap: review, license, migrate and support", step: "Step" },
    platforms: { placeholder: "Image to come", windowTitle: "Platform" },
    faq: { aria: "Frequently asked questions" },
    cta: { status: "Talk to our team" },
    filter: { aria: "Filter platforms by area", all: "All", count: "{n} platforms shown", countOne: "1 platform shown" },
    category: {
      statPlatforms: "Platforms",
      statAreas: "Platform areas",
      statSteps: "Lifecycle steps",
      areasEyebrow: "Platform areas",
      ctaTag: "Licensing, migration or support?",
      ctaTitle: "Tell us what you run today and we will tell you honestly what to keep, change or retire.",
    },
    stack: { aria: "Illustration of layered application windows" },
  },
  generic: {
    overview: { eyebrow: "Overview", title: "{vendor} in", accent: "our practice.", aria: "{vendor} capabilities" },
    families: { lead: "The product families we specify, deploy and support." },
    why: { eyebrow: "Why we recommend it", title: "Why we recommend", lead: "Honest reasons, and honest limits." },
    deliver: { eyebrow: "How we work", title: "How we work with" },
  },
  pager: { previous: "← Previous", all: "All vendors", next: "Next →", aria: "More {category} vendors" },
  card: { explore: "Explore" },
  cta: { button: "Talk to us", defaultTag: "Considering {vendor}?", defaultTitle: "Tell us about your environment and we will tell you honestly if it fits." },
};

export type Dictionary = typeof en;
