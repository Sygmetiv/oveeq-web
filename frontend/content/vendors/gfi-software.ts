import type { Vendor } from "../../lib/content/types";

/**
 * GFI Software. All copy is original OVEEQ wording; no external assets.
 * TODO(client): confirm the exact GFI Software relationship and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check GFI's brand and logo usage guidelines. The light-on-dark logo file is a recoloured version; replace it with the official light logo.
 * TODO(client): product names were read from gfi.ai (the site gfi.com redirects to) on 2026-12-05: KerioControl, LanGuard AI, MailEssentials AI, Archiver AI. Several names now carry an "AI" suffix; whether the older names are retired could not be confirmed. kerio.com was not read.
 * TODO(client): confirm each coverage level and each threat-to-control sentence ("helps address" wording only). Archiver AI is an email archiving product, so no data-loss-prevention or compliance claim is made.
 * TODO(client): confirm that OVEEQ offers all four families, the Riyadh team and vendor-independence statements, and the NCA wording ("designed with ... in mind"; no compliance claim is made).
 * TODO(client): re-checked against gfi.ai on 2026-12-08: current names confirmed (KerioControl, LanGuard AI, MailEssentials AI, Archiver AI, KerioConnect, Exinda AI, ClearView AI and FaxMaker). No change was needed to the product names on this page.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const gfiSoftware: Vendor = {
  slug: "gfi-software",
  category: "cybersecurity",
  order: 10,
  name: "GFI Software",
  logo: { src: "/assets/logos/partners/gfisoftware-v2.png", darkSrc: "/assets/logos/partners/gfisoftware-on-dark-v2.png", alt: "GFI Software", treatment: "original" },
  theme: { accent: "#288cd4", accentLight: "#5eb2f6", deep: "#001c33", glow: "#3899e2", tint: "#f0f8ff", ink: "#0673b7", inkOnDark: "#2a8ed6", btnFrom: "#288cd4", btnTo: "#50a8ee", onAccent: "#04060f", glowStrength: 18 },
  hero: {
    eyebrow: "Cybersecurity",
    headline: { highlight: "GFI Software", after: "Network security and email tools" },
    paragraph: "Firewall, patching and email security tools from GFI Software, specified and supported by our Riyadh team for Saudi organisations.",
    stats: [
      { value: "4", label: "Product families" },
      { value: "4", label: "Delivery steps" },
      { value: "100%", label: "Vendor independent" },
    ],
  },
  intro: {
    eyebrow: "GFI Software in Saudi Arabia",
    headline: "GFI Software, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support GFI security tools for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      { icon: "cyber-consulting", title: "Riyadh-based team", text: "Local engineers who specify, deploy and support GFI tools." },
      { icon: "data-analytics", title: "Practical by design", text: "Focused tools for firewall, patching and email." },
      { icon: "managed-it", title: "Vendor independent", text: "Recommended only where it fits your design." },
    ],
    pills: [],
  },
  coverage: [
    { domain: "network", icon: "networking", label: "Network", level: "core" },
    { domain: "endpoint", icon: "endpoint", label: "Endpoint", level: "supported" },
    { domain: "cloud", icon: "cloud-services", label: "Cloud", level: "not-offered" },
    { domain: "identity", icon: "identity", label: "Identity", level: "not-offered" },
    { domain: "email", icon: "email", label: "Email", level: "core" },
    { domain: "data", icon: "data-shield", label: "Data", level: "supported" },
  ],
  productFamilies: [
    {
      slug: "firewall",
      title: "Firewall",
      text: "A unified threat management firewall that combines filtering, intrusion prevention and secure access in one appliance.",
      icon: "security-appliances",
      tags: ["KerioControl", "Intrusion prevention", "Content filtering"],
    },
    {
      slug: "patching",
      title: "Patching and vulnerability scanning",
      text: "Find unpatched systems and known weaknesses across your network, and apply updates in a controlled way.",
      icon: "managed-it",
      tags: ["LanGuard AI", "Patch management", "Vulnerability scanning"],
    },
    {
      slug: "email-security",
      title: "Email security",
      text: "Filtering for phishing, impersonation and unwanted mail before it reaches your users.",
      icon: "communication",
      tags: ["MailEssentials AI", "Anti-phishing", "Anti-spam"],
    },
    {
      slug: "email-archiving",
      title: "Email archiving",
      text: "A searchable archive of company email that helps with retention and finding past messages.",
      icon: "disaster-recovery",
      tags: ["Archiver AI", "Email retention", "Search"],
    },
  ],
  threatMap: {
    eyebrow: "Threat to control",
    headline: "From common threats",
    highlight: "to the right control.",
    paragraph: "Pick a threat to see the kind of control that helps address it, and where GFI fits.",
    items: [
      { threat: "Phishing and spam", control: "Email security", text: "MailEssentials AI helps address phishing and impersonation by scanning inbound mail before delivery." },
      { threat: "Unpatched systems", control: "Patching and vulnerability scanning", text: "LanGuard AI helps address known weaknesses by finding unpatched machines and supporting updates." },
      { threat: "Attacks on the network edge", control: "Firewall and threat management", text: "KerioControl helps address unwanted traffic by filtering and inspecting it at the edge of your network." },
    ],
  },
  featuredPlatforms: {
    eyebrow: "Featured GFI platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the tools we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      { kind: "Firewall", name: "KerioControl", text: ["Unified threat management firewall"], image: { art: "firewall" }, topic: "GFI KerioControl", cta: "Talk to us", verified: true },
      { kind: "Patch management", name: "LanGuard AI", text: ["Patching and vulnerability scanning"], image: { art: "patching" }, topic: "GFI LanGuard", cta: "Talk to us", verified: true },
      { kind: "Email security", name: "MailEssentials AI", text: ["Email security and anti-phishing"], image: { art: "email-security" }, topic: "GFI MailEssentials", cta: "Talk to us", verified: true },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Focused tools work best when someone owns the set-up and the upkeep. We can be that team.",
    cards: [
      { icon: "cyber-consulting", featured: true, title: "Risk-first selection", text: "We start from your risks, then choose controls. GFI is used where it fits." },
      { icon: "managed-it", title: "Local market knowledge", text: "We work with Saudi organisations every day and design around how they operate." },
      { icon: "it-deployment", title: "End-to-end service", text: "Assessment, deployment and support from one team, so nothing falls between suppliers." },
      { icon: "system-integration", title: "A Saudi-focused approach", text: "Planning designed with Saudi NCA requirements in mind, where they apply." },
    ],
  },
  process: {
    eyebrow: "Security lifecycle",
    headline: "How we work with",
    highlight: "GFI Software.",
    paragraph: "Every security project follows the same disciplined loop, whichever brand fits best.",
    steps: [
      { number: 1, illustration: "assess", title: "Assess", text: "We review your network, patch state and mail flow before recommending anything." },
      { number: 2, illustration: "specify", title: "Design", text: "We map tools to your risks, compare options across brands and document the design." },
      { number: 3, illustration: "deploy", title: "Deploy", text: "Installation, configuration and migration with minimal disruption, tested and documented." },
      { number: 4, illustration: "support", title: "Monitor and support", text: "Patch cycles, updates and a local team that answers when you call." },
    ],
    note: "Whatever is specified, GFI follows the same lifecycle we apply to every security platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about GFI Software.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for GFI Software projects?",
        answer: "We map tools to your risks, compare options across brands and document the design. We then install, configure and migrate with minimal disruption, and support it afterwards.",
      },
      {
        question: "Which GFI products do we need?",
        answer: "GFI covers a firewall (KerioControl), patching and vulnerability scanning (LanGuard AI), email security (MailEssentials AI) and email archiving (Archiver AI). We map them to your risks and propose only what you need.",
      },
      {
        question: "How is patching handled with LanGuard AI?",
        answer: "LanGuard AI finds unpatched systems and known weaknesses across your network and applies updates in a controlled way. We set it up and document how updates are rolled out.",
      },
      {
        question: "What do you look at before recommending GFI Software?",
        answer: "We review your network, patch state and mail flow before recommending anything. We then compare options across brands, so GFI Software is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers patch cycles, updates and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Considering GFI Software?", title: "Talk to our team about GFI in Saudi Arabia." },
  seo: {
    title: "GFI Software | Cybersecurity | OVEEQ Saudi Arabia",
    description: "Firewall, patching and email security tools from GFI Software, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
