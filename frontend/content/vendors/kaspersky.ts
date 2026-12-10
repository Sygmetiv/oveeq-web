import type { Vendor } from "../../lib/content/types";

/**
 * Kaspersky. All copy is original OVEEQ wording; no external assets.
 * TODO(client): confirm the exact Kaspersky relationship and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check Kaspersky's brand and logo usage guidelines. The logo is shown as a white mono version on the dark hero (brand green is used for the theme).
 * TODO(client): product names were read from kaspersky.com on 2026-12-05 (Kaspersky Next, Kaspersky Next EDR Optimum, Kaspersky Next XDR Expert, Kaspersky MDR, Kaspersky Threat Intelligence, Hybrid Cloud Security). The old names "Endpoint Security for Business" and "Security Center" were not on the pages read, so they are not used; the server, email, central-management and data products could not be confirmed and are left out.
 * TODO(client): the site showed no IT network, identity, email or data product, so those domains are shown as not offered; please confirm each.
 * TODO(client): confirm each coverage level and each threat-to-control sentence ("helps address" wording only).
 * TODO(client): confirm that OVEEQ offers all five families, the Riyadh team and vendor-independence statements, and the NCA wording ("designed with ... in mind"; no compliance claim is made).
 * TODO(client): re-checked against kaspersky.com on 2026-12-08: current names confirmed (Kaspersky Next (EDR Foundations, EDR Optimum, EDR Expert, XDR Optimum, XDR Expert, MXDR Optimum), Kaspersky MDR, Threat Intelligence and Hybrid Cloud Security). No change was needed to the product names on this page.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const kaspersky: Vendor = {
  slug: "kaspersky",
  category: "cybersecurity",
  order: 5,
  name: "Kaspersky",
  logo: { src: "/assets/logos/partners/kaspersky.svg", alt: "Kaspersky", treatment: "white" },
  theme: { accent: "#006d5c", accentLight: "#42907f", deep: "#00211a", glow: "#4ea491", tint: "#f0f9f6", ink: "#006d5c", inkOnDark: "#409784", btnFrom: "#036858", btnTo: "#2f8271", onAccent: "#ffffff", glowStrength: 18 },
  hero: {
    eyebrow: "Cybersecurity",
    headline: { highlight: "Kaspersky", after: "Endpoint security and threat intelligence" },
    paragraph: "Endpoint protection, detection and response and threat intelligence from Kaspersky, specified and supported by our Riyadh team for Saudi organisations.",
    stats: [
      { value: "5", label: "Product families" },
      { value: "4", label: "Delivery steps" },
      { value: "100%", label: "Vendor independent" },
    ],
  },
  intro: {
    eyebrow: "Kaspersky in Saudi Arabia",
    headline: "Kaspersky, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support Kaspersky security for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      { icon: "cyber-consulting", title: "Riyadh-based team", text: "Local engineers who specify, deploy and support Kaspersky." },
      { icon: "data-analytics", title: "Sized to your needs", text: "Tiers from endpoint protection up to extended detection." },
      { icon: "managed-it", title: "Vendor independent", text: "Recommended only where it fits your design." },
    ],
    pills: [],
  },
  coverage: [
    { domain: "network", icon: "networking", label: "Network", level: "not-offered" },
    { domain: "endpoint", icon: "endpoint", label: "Endpoint", level: "core" },
    { domain: "cloud", icon: "cloud-services", label: "Cloud", level: "supported" },
    { domain: "identity", icon: "identity", label: "Identity", level: "not-offered" },
    { domain: "email", icon: "email", label: "Email", level: "not-offered" },
    { domain: "data", icon: "data-shield", label: "Data", level: "not-offered" },
  ],
  productFamilies: [
    {
      slug: "endpoint-edr",
      title: "Endpoint protection and EDR",
      text: "Protection and detection and response for workstations and servers, in tiers that grow with your team.",
      icon: "cyber-software",
      tags: ["Kaspersky Next", "EDR Foundations", "EDR Optimum", "EDR Expert"],
    },
    {
      slug: "extended-detection",
      title: "Extended detection",
      text: "Detection and response that looks beyond the endpoint, for teams with their own analysts.",
      icon: "security-ops",
      tags: ["Kaspersky Next XDR Expert", "Open XDR platform"],
    },
    {
      slug: "managed-detection",
      title: "Managed detection and response",
      text: "Monitoring and response delivered as a service, for teams that want expert help watching alerts.",
      icon: "managed-it",
      tags: ["Kaspersky MDR", "Managed XDR option"],
    },
    {
      slug: "threat-intelligence",
      title: "Threat intelligence",
      text: "Threat data and analysis that inform detection and help your team prioritise.",
      icon: "data-analytics",
      tags: ["Kaspersky Threat Intelligence"],
    },
    {
      slug: "hybrid-cloud",
      title: "Hybrid cloud security",
      text: "Protection for workloads that run across on-premises and cloud environments.",
      icon: "cloud-services",
      tags: ["Hybrid Cloud Security"],
    },
  ],
  threatMap: {
    eyebrow: "Threat to control",
    headline: "From common threats",
    highlight: "to the right control.",
    paragraph: "Pick a threat to see the kind of control that helps address it, and where Kaspersky fits.",
    items: [
      { threat: "Malware and ransomware", control: "Endpoint protection and EDR", text: "Kaspersky Next helps address malware by protecting devices and giving your team detection and response tools." },
      { threat: "Attacks that cross several systems", control: "Extended detection and response", text: "Kaspersky Next XDR Expert helps address multi-step attacks by connecting signals from more than one source." },
      { threat: "Not enough analysts", control: "Managed detection and response", text: "Kaspersky MDR helps address limited staffing by having specialists monitor alerts and respond." },
      { threat: "Not knowing what to prioritise", control: "Threat intelligence", text: "Kaspersky Threat Intelligence helps address alert overload by adding context about the threats that matter to you." },
    ],
  },
  featuredPlatforms: {
    eyebrow: "Featured Kaspersky platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      { kind: "Endpoint protection", name: "Kaspersky Next", text: ["Endpoint protection and EDR in tiers"], image: { art: "endpoint" }, topic: "Kaspersky Next", cta: "Talk to us", verified: true },
      { kind: "Managed service", name: "Kaspersky MDR", text: ["Managed detection and response"], image: { art: "monitoring" }, topic: "Kaspersky MDR", cta: "Talk to us", verified: true },
      { kind: "Intelligence", name: "Kaspersky Threat Intelligence", text: ["Threat data and analysis for your team"], image: { art: "siem" }, topic: "Kaspersky Threat Intelligence", cta: "Talk to us", verified: true },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Choosing the right tier and rolling it out cleanly matters as much as the product itself.",
    cards: [
      { icon: "cyber-consulting", featured: true, title: "Risk-first selection", text: "We start from your risks, then choose controls. Kaspersky is used where it fits." },
      { icon: "managed-it", title: "Local market knowledge", text: "We work with Saudi organisations every day and design around how they operate." },
      { icon: "it-deployment", title: "End-to-end service", text: "Assessment, rollout and support from one team, so nothing falls between suppliers." },
      { icon: "system-integration", title: "A Saudi-focused approach", text: "Planning designed with Saudi NCA requirements in mind, where they apply." },
    ],
  },
  process: {
    eyebrow: "Security lifecycle",
    headline: "How we work with",
    highlight: "Kaspersky.",
    paragraph: "Every security project follows the same disciplined loop, whichever brand fits best.",
    steps: [
      { number: 1, illustration: "assess", title: "Assess", text: "We review your devices, risks and existing controls before recommending anything." },
      { number: 2, illustration: "specify", title: "Design", text: "We choose the right tier, compare options across brands and document the design." },
      { number: 3, illustration: "deploy", title: "Deploy", text: "Rollout in stages with minimal disruption, tested and documented." },
      { number: 4, illustration: "support", title: "Monitor and support", text: "Policy tuning, updates and a local team that answers when you call." },
    ],
    note: "Whatever is specified, Kaspersky follows the same lifecycle we apply to every security platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Kaspersky.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for Kaspersky projects?",
        answer: "We choose the right tier, compare options across brands and document the design. We then roll it out in stages with minimal disruption, test it and support it afterwards.",
      },
      {
        question: "How do we choose between the Kaspersky EDR tiers?",
        answer: "Kaspersky Next comes in tiers called EDR Foundations, EDR Optimum and EDR Expert that grow with your team. We choose the tier from your team's skills and needs, and document why.",
      },
      {
        question: "When do we need MDR or XDR instead of endpoint tools?",
        answer: "XDR looks beyond the endpoint, for teams with their own analysts. MDR is monitoring and response delivered as a service, for teams that want expert help watching alerts. We match it to the people you have.",
      },
      {
        question: "What do you look at before recommending Kaspersky?",
        answer: "We review your devices, risks and existing controls before recommending anything. We then compare options across brands, so Kaspersky is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers policy tuning, updates and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Considering Kaspersky?", title: "Talk to our team about Kaspersky in Saudi Arabia." },
  seo: {
    title: "Kaspersky | Cybersecurity | OVEEQ Saudi Arabia",
    description: "Endpoint protection, detection and response and threat intelligence from Kaspersky, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
