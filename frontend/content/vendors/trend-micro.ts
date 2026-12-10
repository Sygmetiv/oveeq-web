import type { Vendor } from "../../lib/content/types";

/**
 * Trend Micro. All copy is original OVEEQ wording; no external assets.
 * TODO(client): confirm the exact Trend Micro relationship and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check Trend Micro's brand and logo usage guidelines for the hero logo.
 * TODO(client): product names were read from trendmicro.com on 2026-12-05 (Trend Vision One, Endpoint Security, Workload Security, Email and Collaboration Security, Cloud Security, Network Security, Security Operations). The site also uses a "TrendAI" business brand name (for example "TrendAI Vision One"); please confirm which form to show. "Apex One", "Deep Security" and "Server & Workload Protection" were not on the pages read and are not used.
 * TODO(client): confirm each coverage level and each threat-to-control sentence ("helps address" wording only).
 * TODO(client): confirm that OVEEQ offers all five families, the Riyadh team and vendor-independence statements, and the NCA wording ("designed with ... in mind"; no compliance claim is made).
 * TODO(client): re-checked against trendmicro.com on 2026-12-08: the site is introducing TrendAI as the new global brand (for example 'TrendAI Vision One TippingPoint') while other pages still say Trend Vision One and Trend Cloud One. Names here follow the older Trend Vision One wording; confirm which name OVEEQ should use before launch.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const trendMicro: Vendor = {
  slug: "trend-micro",
  category: "cybersecurity",
  order: 6,
  name: "Trend Micro",
  logo: { src: "/assets/logos/partners/trendmicro.svg", alt: "Trend Micro", treatment: "original" },
  theme: { accent: "#d71921", accentLight: "#fc5950", deep: "#240f0d", glow: "#fb4742", tint: "#fff4f2", ink: "#d71921", inkOnDark: "#f6413d", btnFrom: "#bb0817", btnTo: "#de3331", onAccent: "#ffffff", glowStrength: 11 },
  hero: {
    eyebrow: "Cybersecurity",
    headline: { highlight: "Trend Micro", after: "Endpoint, XDR and email security" },
    paragraph: "Endpoint, email, network and cloud protection on the Trend Vision One platform, specified and supported by our Riyadh team for Saudi organisations.",
    stats: [
      { value: "5", label: "Product families" },
      { value: "4", label: "Delivery steps" },
      { value: "100%", label: "Vendor independent" },
    ],
  },
  intro: {
    eyebrow: "Trend Micro in Saudi Arabia",
    headline: "Trend Micro, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support Trend Micro security for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      { icon: "cyber-consulting", title: "Riyadh-based team", text: "Local engineers who specify, deploy and support the platform." },
      { icon: "data-analytics", title: "Sized to your estate", text: "Controls chosen for your devices, servers and cloud use." },
      { icon: "managed-it", title: "Vendor independent", text: "Recommended only where it fits your design." },
    ],
    pills: [],
  },
  coverage: [
    { domain: "network", icon: "networking", label: "Network", level: "core" },
    { domain: "endpoint", icon: "endpoint", label: "Endpoint", level: "core" },
    { domain: "cloud", icon: "cloud-services", label: "Cloud", level: "core" },
    { domain: "identity", icon: "identity", label: "Identity", level: "supported" },
    { domain: "email", icon: "email", label: "Email", level: "core" },
    { domain: "data", icon: "data-shield", label: "Data", level: "supported" },
  ],
  productFamilies: [
    {
      slug: "endpoint-workload",
      title: "Endpoint and workload security",
      text: "Protection for user devices, physical servers and virtual machines from one platform.",
      icon: "cyber-software",
      tags: ["Endpoint Security", "Workload Security", "Trend Vision One"],
    },
    {
      slug: "email-collaboration",
      title: "Email and collaboration",
      text: "Protection for mailboxes and shared workspaces against phishing, impersonation and malware.",
      icon: "communication",
      tags: ["Email and Collaboration Security", "Microsoft 365", "Google Workspace"],
    },
    {
      slug: "cloud-security",
      title: "Cloud security",
      text: "Protection for files, containers and code in the cloud environments you use.",
      icon: "cloud-services",
      tags: ["Cloud Security", "File Security", "Container Security"],
    },
    {
      slug: "network-security",
      title: "Network security",
      text: "Inspection and detection on the network, and secure access for users.",
      icon: "networking",
      tags: ["Network Security", "Network detection and response", "Zero trust secure access"],
    },
    {
      slug: "security-operations",
      title: "Security operations",
      text: "Detection and response that correlates signals across security layers into one view.",
      icon: "security-ops",
      tags: ["Security Operations", "Extended detection and response", "Managed XDR"],
    },
  ],
  threatMap: {
    eyebrow: "Threat to control",
    headline: "From common threats",
    highlight: "to the right control.",
    paragraph: "Pick a threat to see the kind of control that helps address it, and where Trend Micro fits.",
    items: [
      { threat: "Phishing and business email compromise", control: "Email and collaboration security", text: "Email and Collaboration Security helps address impersonation and phishing by inspecting messages and shared files." },
      { threat: "Ransomware on devices and servers", control: "Endpoint and workload security", text: "Endpoint Security and Workload Security help address ransomware by protecting devices and servers from one platform." },
      { threat: "Attacks that span several layers", control: "Extended detection and response", text: "Trend Vision One helps address multi-step attacks by correlating signals from endpoint, email, network and cloud." },
      { threat: "Risky cloud workloads", control: "Cloud security", text: "Cloud Security helps address vulnerable files, containers and code by checking them where they run." },
    ],
  },
  featuredPlatforms: {
    eyebrow: "Featured Trend Micro platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      { kind: "Platform", name: "Trend Vision One", text: ["Detection and response across security layers"], image: { art: "siem" }, topic: "Trend Micro Vision One", cta: "Talk to us", verified: true },
      { kind: "Email security", name: "Email and Collaboration Security", text: ["Protection for mail and shared workspaces"], image: { art: "email-security" }, topic: "Trend Micro Email and Collaboration Security", cta: "Talk to us", verified: true },
      { kind: "Cloud security", name: "Cloud Security", text: ["Files, containers and code in the cloud"], image: { art: "cloud-posture" }, topic: "Trend Micro Cloud Security", cta: "Talk to us", verified: true },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "A broad platform needs a clear plan for what to switch on first. We help you decide and then run it.",
    cards: [
      { icon: "cyber-consulting", featured: true, title: "Risk-first selection", text: "We start from your risks, then choose controls. Trend Micro is used where it fits." },
      { icon: "managed-it", title: "Local market knowledge", text: "We work with Saudi organisations every day and design around how they operate." },
      { icon: "it-deployment", title: "End-to-end service", text: "Assessment, deployment and support from one team, so nothing falls between suppliers." },
      { icon: "system-integration", title: "A Saudi-focused approach", text: "Planning designed with Saudi NCA requirements in mind, where they apply." },
    ],
  },
  process: {
    eyebrow: "Security lifecycle",
    headline: "How we work with",
    highlight: "Trend Micro.",
    paragraph: "Every security project follows the same disciplined loop, whichever brand fits best.",
    steps: [
      { number: 1, illustration: "assess", title: "Assess", text: "We review your devices, servers, mail and cloud use before recommending anything." },
      { number: 2, illustration: "specify", title: "Design", text: "We choose which layers to cover first, compare options across brands and document the design." },
      { number: 3, illustration: "deploy", title: "Deploy", text: "Rollout in stages with minimal disruption, tested and documented." },
      { number: 4, illustration: "support", title: "Monitor and support", text: "Policy tuning, updates and a local team that answers when you call." },
    ],
    note: "Whatever is specified, Trend Micro follows the same lifecycle we apply to every security platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Trend Micro.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for Trend Micro projects?",
        answer: "We choose which layers to cover first, compare options across brands and document the design. We then roll it out in stages with minimal disruption, test it and support it afterwards.",
      },
      {
        question: "Which Trend Micro layers should we cover first?",
        answer: "The range covers endpoints and workloads, email and collaboration, cloud, network and security operations. We start from your risks and cover the layers that close your biggest gaps first.",
      },
      {
        question: "Does Trend Micro protect Microsoft 365 or Google Workspace?",
        answer: "Email and Collaboration Security protects mailboxes and shared workspaces against phishing, impersonation and malware, and covers Microsoft 365 and Google Workspace. We confirm your setup during the assessment.",
      },
      {
        question: "What do you look at before recommending Trend Micro?",
        answer: "We review your devices, servers, mail and cloud use before recommending anything. We then compare options across brands, so Trend Micro is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers policy tuning, updates and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Considering Trend Micro?", title: "Talk to our team about Trend Micro in Saudi Arabia." },
  seo: {
    title: "Trend Micro | Cybersecurity | OVEEQ Saudi Arabia",
    description: "Endpoint, email, network and cloud protection on the Trend Vision One platform, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
