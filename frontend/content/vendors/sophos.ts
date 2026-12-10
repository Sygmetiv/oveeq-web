import type { Vendor } from "../../lib/content/types";

/**
 * Sophos. All copy is original OVEEQ wording; no external assets.
 * TODO(client): confirm the exact Sophos relationship and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check Sophos' brand and logo usage guidelines for the hero logo.
 * TODO(client): product names were read from sophos.com on 2026-12-05 (Sophos Endpoint, Sophos EDR, Sophos Firewall, Sophos Email, Sophos MDR). The old name "Intercept X" does not appear on the site now and is not used; "Sophos Central" could not be confirmed as a current product name and is left out.
 * TODO(client): Sophos shows no data-protection product in its menu, so "Data" is shown as not offered; please confirm.
 * TODO(client): confirm each coverage level and each threat-to-control sentence ("helps address" wording only).
 * TODO(client): confirm that OVEEQ offers all four families, the Riyadh team and vendor-independence statements, and the NCA wording ("designed with ... in mind"; no compliance claim is made).
 * TODO(client): re-checked against sophos.com on 2026-12-08: current names confirmed (endpoint and EDR, XDR, Next-Gen SIEM, firewall, NDR, ZTNA, email, switches, wireless and MDR (listed as a service); Intercept X no longer appears on the products page). No change was needed to the product names on this page.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const sophos: Vendor = {
  slug: "sophos",
  category: "cybersecurity",
  order: 4,
  name: "Sophos",
  logo: { src: "/assets/logos/partners/sophos-v2.png", darkSrc: "/assets/logos/partners/sophos-on-dark-v2.png", alt: "Sophos", treatment: "original" },
  theme: { accent: "#0274ba", accentLight: "#4799dc", deep: "#001c34", glow: "#3c99e1", tint: "#f0f8ff", ink: "#0e73b5", inkOnDark: "#2e8dd4", btnFrom: "#157cc2", btnTo: "#4298dc", onAccent: "#04060f", glowStrength: 18 },
  hero: {
    eyebrow: "Cybersecurity",
    headline: { highlight: "Sophos", after: "Endpoint, firewall and managed detection" },
    paragraph: "Endpoint, firewall, email and managed detection from Sophos, specified and supported by our Riyadh team for Saudi organisations.",
    stats: [
      { value: "4", label: "Product families" },
      { value: "4", label: "Delivery steps" },
      { value: "100%", label: "Vendor independent" },
    ],
  },
  intro: {
    eyebrow: "Sophos in Saudi Arabia",
    headline: "Sophos, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support Sophos security for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      { icon: "cyber-consulting", title: "Riyadh-based team", text: "Local engineers who specify, deploy and support Sophos." },
      { icon: "data-analytics", title: "Right-sized for lean teams", text: "A joined-up stack suits teams with limited security staff." },
      { icon: "managed-it", title: "Vendor independent", text: "Recommended only where it fits your design." },
    ],
    pills: [],
  },
  coverage: [
    { domain: "network", icon: "networking", label: "Network", level: "core" },
    { domain: "endpoint", icon: "endpoint", label: "Endpoint", level: "core" },
    { domain: "cloud", icon: "cloud-services", label: "Cloud", level: "supported" },
    { domain: "identity", icon: "identity", label: "Identity", level: "supported" },
    { domain: "email", icon: "email", label: "Email", level: "core" },
    { domain: "data", icon: "data-shield", label: "Data", level: "not-offered" },
  ],
  productFamilies: [
    {
      slug: "endpoint-protection",
      title: "Endpoint protection",
      text: "Protection for Windows, macOS and Linux devices, with detection and response added when you need it.",
      icon: "cyber-software",
      tags: ["Sophos Endpoint", "Sophos EDR", "Windows, macOS, Linux"],
    },
    {
      slug: "firewall",
      title: "Firewall",
      text: "A next-generation firewall that shares what it sees with the rest of your Sophos protection.",
      icon: "security-appliances",
      tags: ["Sophos Firewall", "Built-in SD-WAN", "Network detection"],
    },
    {
      slug: "email-security",
      title: "Email security",
      text: "Defence against phishing and unwanted mail, with options to train staff to spot it.",
      icon: "communication",
      tags: ["Sophos Email", "Phishing protection", "Awareness training"],
    },
    {
      slug: "managed-detection",
      title: "Managed detection and response",
      text: "Analysts monitor and respond around the clock, so a small IT team is not alone overnight.",
      icon: "security-ops",
      tags: ["Sophos MDR", "24/7 monitoring", "Analyst-led response"],
    },
  ],
  threatMap: {
    eyebrow: "Threat to control",
    headline: "From common threats",
    highlight: "to the right control.",
    paragraph: "Pick a threat to see the kind of control that helps address it, and where Sophos fits.",
    items: [
      { threat: "Ransomware", control: "Endpoint protection and response", text: "Sophos Endpoint and Sophos EDR help address ransomware by stopping known behaviour and supporting investigation." },
      { threat: "Phishing", control: "Email security and awareness", text: "Sophos Email helps address phishing by filtering suspicious messages before they reach your staff." },
      { threat: "Attacks on the network edge", control: "Next-generation firewalling", text: "Sophos Firewall helps address unwanted traffic by inspecting it and applying policy at each site." },
      { threat: "Out-of-hours attacks", control: "Managed detection and response", text: "Sophos MDR helps address overnight gaps by having analysts watch for threats and respond." },
    ],
  },
  featuredPlatforms: {
    eyebrow: "Featured Sophos platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      { kind: "Endpoint protection", name: "Sophos Endpoint", text: ["Protection for devices, with optional detection and response"], image: { art: "endpoint" }, topic: "Sophos Endpoint", cta: "Talk to us", verified: true },
      { kind: "Firewall", name: "Sophos Firewall", text: ["Next-generation firewall with built-in SD-WAN"], image: { art: "firewall" }, topic: "Sophos Firewall", cta: "Talk to us", verified: true },
      { kind: "Managed service", name: "Sophos MDR", text: ["Analyst-led monitoring and response, around the clock"], image: { art: "monitoring" }, topic: "Sophos MDR", cta: "Talk to us", verified: true },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "A joined-up stack only helps if it is set up well and kept current. That is the part we take care of.",
    cards: [
      { icon: "cyber-consulting", featured: true, title: "Risk-first selection", text: "We start from your risks, then choose controls. Sophos is used where it fits." },
      { icon: "managed-it", title: "Local market knowledge", text: "We work with Saudi organisations every day and design around how they operate." },
      { icon: "it-deployment", title: "End-to-end service", text: "Assessment, deployment and support from one team, so nothing falls between suppliers." },
      { icon: "system-integration", title: "A Saudi-focused approach", text: "Planning designed with Saudi NCA requirements in mind, where they apply." },
    ],
  },
  process: {
    eyebrow: "Security lifecycle",
    headline: "How we work with",
    highlight: "Sophos.",
    paragraph: "Every security project follows the same disciplined loop, whichever brand fits best.",
    steps: [
      { number: 1, illustration: "assess", title: "Assess", text: "We review your devices, sites and existing controls before recommending anything." },
      { number: 2, illustration: "specify", title: "Design", text: "We map controls to your risks, compare options across brands and document the design." },
      { number: 3, illustration: "deploy", title: "Deploy", text: "Installation, configuration and migration with minimal disruption, tested and documented." },
      { number: 4, illustration: "support", title: "Monitor and support", text: "Policy tuning, updates and a local team that answers when you call." },
    ],
    note: "Whatever is specified, Sophos follows the same lifecycle we apply to every security platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Sophos.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for Sophos projects?",
        answer: "We map controls to your risks, compare options across brands and document the design. We then install, configure and migrate with minimal disruption, and support it afterwards.",
      },
      {
        question: "Do we need MDR as well as endpoint protection?",
        answer: "Sophos MDR has analysts monitor and respond around the clock, so a small IT team is not alone overnight. We help you decide whether your team needs that cover, based on its size and your risks.",
      },
      {
        question: "Do the Sophos products work together?",
        answer: "Sophos Firewall shares what it sees with the rest of your Sophos protection. We design the products as one set where that helps, and say so if a single product is enough.",
      },
      {
        question: "What do you look at before recommending Sophos?",
        answer: "We review your devices, sites and existing controls before recommending anything. We then compare options across brands, so Sophos is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers policy tuning, updates and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Considering Sophos?", title: "Talk to our team about Sophos in Saudi Arabia." },
  seo: {
    title: "Sophos | Cybersecurity | OVEEQ Saudi Arabia",
    description: "Endpoint, firewall, email and managed detection from Sophos, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
