import type { Vendor } from "../../lib/content/types";

/**
 * LinkShadow. All copy is original OVEEQ wording; no external assets.
 * TODO(client): confirm the exact LinkShadow relationship and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check LinkShadow's brand and logo usage guidelines. The supplied light-on-dark logo file (linkshadow-on-dark.png) is cut off at its right edge (the final "W" is clipped); please supply a corrected or official file.
 * TODO(client): product names were read from the linkshadow.com homepage on 2026-12-05 (Network Detection and Response, Identity Threat Detection and Response, Data Security Posture Management, User and Entity Behavior Analytics, CyberMeshX Platform). Subpages were not read. The old family names "Identity Intelligence" and "Threat Hunting" were not on the homepage and are not used.
 * TODO(client): confirm each coverage level (endpoint and email shown as not offered because none appeared on the homepage) and each threat-to-control sentence ("helps address" wording only).
 * TODO(client): confirm that OVEEQ offers all five families, the Riyadh team and vendor-independence statements, and the NCA wording ("designed with ... in mind"; no compliance claim is made).
 * TODO(client): re-checked against linkshadow.com on 2026-12-08: current names confirmed (NDR, ITDR, DSPM, UEBA, Open XDR, MDR, Cloud Detection and Response and the CyberMeshX Platform). No change was needed to the product names on this page.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const linkshadow: Vendor = {
  slug: "linkshadow",
  category: "cybersecurity",
  order: 9,
  name: "LinkShadow",
  logo: { src: "/assets/logos/partners/linkshadow-v2.png", darkSrc: "/assets/logos/partners/linkshadow-on-dark-v2.png", alt: "LinkShadow", treatment: "original" },
  theme: { accent: "#e94c44", accentLight: "#ff887c", deep: "#240f0d", glow: "#f2554c", tint: "#fff4f2", ink: "#ce302d", inkOnDark: "#ed4f47", btnFrom: "#e94c44", btnTo: "#fc786c", onAccent: "#04060f", glowStrength: 11 },
  hero: {
    eyebrow: "Cybersecurity",
    headline: { highlight: "LinkShadow", after: "Network detection and analytics" },
    paragraph: "Network, identity and data threat detection from LinkShadow, specified and supported by our Riyadh team for Saudi organisations.",
    stats: [
      { value: "5", label: "Product families" },
      { value: "4", label: "Delivery steps" },
      { value: "100%", label: "Vendor independent" },
    ],
  },
  intro: {
    eyebrow: "LinkShadow in Saudi Arabia",
    headline: "LinkShadow, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support LinkShadow detection for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      { icon: "cyber-consulting", title: "Riyadh-based team", text: "Local engineers who specify, deploy and support LinkShadow." },
      { icon: "data-analytics", title: "Alongside what you have", text: "Added visibility that works with your existing controls." },
      { icon: "managed-it", title: "Vendor independent", text: "Recommended only where it fits your design." },
    ],
    pills: [],
  },
  coverage: [
    { domain: "network", icon: "networking", label: "Network", level: "core" },
    { domain: "endpoint", icon: "endpoint", label: "Endpoint", level: "not-offered" },
    { domain: "cloud", icon: "cloud-services", label: "Cloud", level: "supported" },
    { domain: "identity", icon: "identity", label: "Identity", level: "core" },
    { domain: "email", icon: "email", label: "Email", level: "not-offered" },
    { domain: "data", icon: "data-shield", label: "Data", level: "core" },
  ],
  productFamilies: [
    {
      slug: "network-detection",
      title: "Network detection and response",
      text: "Analysis of network traffic that helps spot suspicious behaviour and movement between systems.",
      icon: "security-ops",
      tags: ["Network Detection and Response", "Traffic analysis", "Lateral movement"],
    },
    {
      slug: "identity-threats",
      title: "Identity threat detection",
      text: "Detection of attacks that use legitimate accounts, based on how users normally behave.",
      icon: "cyber-consulting",
      tags: ["Identity Threat Detection and Response", "User behaviour baselines"],
    },
    {
      slug: "data-posture",
      title: "Data security posture",
      text: "Finding where sensitive data lives and how exposed it is, so you can reduce the risk.",
      icon: "data-analytics",
      tags: ["Data Security Posture Management", "Sensitive data discovery"],
    },
    {
      slug: "behaviour-analytics",
      title: "Behaviour analytics",
      text: "Baselines of normal activity for users and devices, so unusual behaviour stands out.",
      icon: "cyber-software",
      tags: ["User and Entity Behavior Analytics", "Anomaly detection"],
    },
    {
      slug: "unified-platform",
      title: "Unified platform",
      text: "One platform that ties detection data from several products together for analysts.",
      icon: "system-integration",
      tags: ["CyberMeshX Platform", "Open XDR", "Cloud detection and response"],
    },
  ],
  threatMap: {
    eyebrow: "Threat to control",
    headline: "From common threats",
    highlight: "to the right control.",
    paragraph: "Pick a threat to see the kind of control that helps address it, and where LinkShadow fits.",
    items: [
      { threat: "Attackers moving inside the network", control: "Network detection and response", text: "Network Detection and Response helps address lateral movement by analysing traffic for behaviour that does not look normal." },
      { threat: "Misused accounts", control: "Identity threat detection", text: "Identity Threat Detection and Response helps address account misuse by flagging activity that differs from a user's usual pattern." },
      { threat: "Exposed sensitive data", control: "Data security posture management", text: "Data Security Posture Management helps address data exposure by showing where sensitive information sits and who can reach it." },
    ],
  },
  featuredPlatforms: {
    eyebrow: "Featured LinkShadow platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      { kind: "Network security", name: "Network Detection and Response", text: ["Detection from network traffic analysis"], image: { art: "monitoring" }, topic: "LinkShadow Network Detection and Response", cta: "Talk to us", verified: true },
      { kind: "Identity security", name: "Identity Threat Detection and Response", text: ["Detection of misused identities"], image: { art: "identity" }, topic: "LinkShadow Identity Threat Detection and Response", cta: "Talk to us", verified: true },
      { kind: "Data security", name: "Data Security Posture Management", text: ["Visibility of sensitive data and its exposure"], image: { art: "dlp" }, topic: "LinkShadow Data Security Posture Management", cta: "Talk to us", verified: true },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Detection only helps when someone tunes it and acts on it. We plan for both from the start.",
    cards: [
      { icon: "cyber-consulting", featured: true, title: "Risk-first selection", text: "We start from your risks, then choose controls. LinkShadow is used where it fits." },
      { icon: "managed-it", title: "Local market knowledge", text: "We work with Saudi organisations every day and design around how they operate." },
      { icon: "it-deployment", title: "End-to-end service", text: "Assessment, deployment and support from one team, so nothing falls between suppliers." },
      { icon: "system-integration", title: "A Saudi-focused approach", text: "Planning designed with Saudi NCA requirements in mind, where they apply." },
    ],
  },
  process: {
    eyebrow: "Security lifecycle",
    headline: "How we work with",
    highlight: "LinkShadow.",
    paragraph: "Every security project follows the same disciplined loop, whichever brand fits best.",
    steps: [
      { number: 1, illustration: "assess", title: "Assess", text: "We review your network, identities and existing controls before recommending anything." },
      { number: 2, illustration: "specify", title: "Design", text: "We plan where to place sensors, compare options across brands and document the design." },
      { number: 3, illustration: "deploy", title: "Deploy", text: "Installation and tuning with minimal disruption, tested and documented." },
      { number: 4, illustration: "support", title: "Monitor and support", text: "Detection tuning, updates and a local team that answers when you call." },
    ],
    note: "Whatever is specified, LinkShadow follows the same lifecycle we apply to every security platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about LinkShadow.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for LinkShadow projects?",
        answer: "We plan where to place sensors, compare options across brands and document the design. We then install and tune with minimal disruption, test it and support it afterwards.",
      },
      {
        question: "What does LinkShadow help us detect?",
        answer: "It analyses network traffic for suspicious behaviour and movement between systems, detects attacks that use legitimate accounts, and builds baselines of normal activity so unusual behaviour stands out.",
      },
      {
        question: "Where do the sensors go, and does it disrupt the network?",
        answer: "We plan sensor placement during the design, then install and tune them with minimal disruption. The result is tested and documented before handover.",
      },
      {
        question: "What do you look at before recommending LinkShadow?",
        answer: "We review your network, identities and existing controls before recommending anything. We then compare options across brands, so LinkShadow is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers detection tuning, updates and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Considering LinkShadow?", title: "Talk to our team about LinkShadow in Saudi Arabia." },
  seo: {
    title: "LinkShadow | Cybersecurity | OVEEQ Saudi Arabia",
    description: "Network, identity and data threat detection from LinkShadow, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
