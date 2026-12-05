/** UI text that is not vendor content: labels, section headings shared by every vendor, aria text. `{vendor}` / `{category}` are filled in by format(). */
export const en = {
  hero: {
    talkAbout: "Talk to us about {vendor}",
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
