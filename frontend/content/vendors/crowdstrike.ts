import type { Vendor } from "../../lib/content/types";

/**
 * CrowdStrike. All copy is original OVEEQ wording; no external assets.
 * TODO(client): confirm the exact CrowdStrike relationship and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check CrowdStrike's brand and logo usage guidelines. The logo is the red wordmark supplied by the client, used on light and dark backgrounds.
 * TODO(client): product names were read from crowdstrike.com on 2026-12-05 (Falcon Insight XDR, Falcon Prevent, Falcon Complete, Falcon Cloud Security, Falcon Next-Gen Identity Security, Falcon Next-Gen SIEM). "Falcon Identity Protection" is no longer the current name and is not used. CrowdStrike sells no network firewall, so "Network" is shown as not offered.
 * TODO(client): confirm each coverage level and each threat-to-control sentence ("helps address" wording only).
 * TODO(client): confirm that OVEEQ offers all five families, the Riyadh team and vendor-independence statements, and the NCA wording ("designed with ... in mind"; no compliance claim is made).
 * TODO(client): re-checked against crowdstrike.com on 2026-12-08: current names confirmed (Falcon Endpoint Security, Cloud Security, Next-Gen Identity Security, Next-Gen SIEM, Exposure Management and Falcon Complete (listed as a service)). No change was needed to the product names on this page.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const crowdstrike: Vendor = {
  slug: "crowdstrike",
  category: "cybersecurity",
  order: 2,
  name: "CrowdStrike",
  logo: { src: "/assets/logos/partners/crowdstrike-red.png", darkSrc: "/assets/logos/partners/crowdstrike-red.png", alt: "CrowdStrike", treatment: "original" },
  theme: { accent: "#ee1212", accentLight: "#fe7363", deep: "#240f0d", glow: "#fd4639", tint: "#fff4f2", ink: "#dd0309", inkOnDark: "#fd3b30", btnFrom: "#bc0206", btnTo: "#e61f1a", onAccent: "#ffffff", glowStrength: 11 },
  hero: {
    eyebrow: "Cybersecurity",
    headline: { highlight: "CrowdStrike", after: "Endpoint and identity protection" },
    paragraph: "Endpoint, identity and cloud protection from the CrowdStrike Falcon platform, specified and supported by our Riyadh team for Saudi organisations.",
    stats: [
      { value: "5", label: "Product families" },
      { value: "4", label: "Delivery steps" },
      { value: "100%", label: "Vendor independent" },
    ],
  },
  intro: {
    eyebrow: "CrowdStrike in Saudi Arabia",
    headline: "CrowdStrike, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support CrowdStrike protection for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      { icon: "cyber-consulting", title: "Riyadh-based team", text: "Local engineers who roll out, tune and support the platform." },
      { icon: "data-analytics", title: "Sized to your endpoints", text: "Policies and rollout planned around your devices and teams." },
      { icon: "managed-it", title: "Vendor independent", text: "Recommended only where it fits your design." },
    ],
    pills: [],
  },
  coverage: [
    { domain: "network", icon: "networking", label: "Network", level: "not-offered" },
    { domain: "endpoint", icon: "endpoint", label: "Endpoint", level: "core" },
    { domain: "cloud", icon: "cloud-services", label: "Cloud", level: "core" },
    { domain: "identity", icon: "identity", label: "Identity", level: "core" },
    { domain: "email", icon: "email", label: "Email", level: "not-offered" },
    { domain: "data", icon: "data-shield", label: "Data", level: "supported" },
  ],
  productFamilies: [
    {
      slug: "endpoint-prevention",
      title: "Endpoint prevention",
      text: "Next-generation antivirus on laptops, desktops and servers, run from one lightweight agent.",
      icon: "cyber-software",
      tags: ["Falcon Prevent", "Device control", "Host firewall management"],
    },
    {
      slug: "detection-response",
      title: "Detection and response",
      text: "Endpoint detection and response backed by threat intelligence, so your team can investigate and contain quickly.",
      icon: "security-ops",
      tags: ["Falcon Insight XDR", "Forensics", "Falcon Next-Gen SIEM"],
    },
    {
      slug: "managed-detection",
      title: "Managed detection and response",
      text: "Round-the-clock monitoring and response delivered as a service, for teams that cannot staff a full security operations room.",
      icon: "managed-it",
      tags: ["Falcon Complete", "24/7 monitoring", "Guided response"],
    },
    {
      slug: "cloud-security",
      title: "Cloud security",
      text: "Posture and workload protection across the cloud environments you run.",
      icon: "cloud-services",
      tags: ["Falcon Cloud Security", "Cloud posture", "Cloud workloads"],
    },
    {
      slug: "identity-security",
      title: "Identity security",
      text: "Protection for the accounts attackers try to take over, including privileged and non-human identities.",
      icon: "cyber-consulting",
      tags: ["Falcon Next-Gen Identity Security", "Privileged access", "Multi-factor authentication"],
    },
  ],
  threatMap: {
    eyebrow: "Threat to control",
    headline: "From common threats",
    highlight: "to the right control.",
    paragraph: "Pick a threat to see the kind of control that helps address it, and where CrowdStrike fits.",
    items: [
      { threat: "Ransomware", control: "Endpoint prevention and response", text: "Falcon Prevent and Falcon Insight XDR help address ransomware by blocking known behaviour and supporting fast containment." },
      { threat: "Stolen credentials", control: "Identity threat protection", text: "Falcon Next-Gen Identity Security helps address account takeover by watching how identities are used and flagging unusual activity." },
      { threat: "Alerts nobody has time to watch", control: "Managed detection and response", text: "Falcon Complete helps address thin overnight coverage by having analysts monitor and respond around the clock." },
      { threat: "Cloud workload compromise", control: "Cloud posture and workload protection", text: "Falcon Cloud Security helps address exposed or compromised cloud workloads by watching posture and activity together." },
    ],
  },
  featuredPlatforms: {
    eyebrow: "Featured CrowdStrike platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      { kind: "Detection and response", name: "Falcon Insight XDR", text: ["Endpoint detection and response with threat intelligence"], image: { art: "endpoint" }, topic: "CrowdStrike Falcon Insight XDR", cta: "Talk to us", verified: true },
      { kind: "Managed service", name: "Falcon Complete", text: ["Managed detection and response, monitored 24/7"], image: { art: "monitoring" }, topic: "CrowdStrike Falcon Complete", cta: "Talk to us", verified: true },
      { kind: "Cloud security", name: "Falcon Cloud Security", text: ["Posture and workload protection for the cloud"], image: { art: "cloud-posture" }, topic: "CrowdStrike Falcon Cloud Security", cta: "Talk to us", verified: true },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "An endpoint platform works best when it is rolled out carefully and tuned to your environment, then supported.",
    cards: [
      { icon: "cyber-consulting", featured: true, title: "Risk-first selection", text: "We start from your risks, then choose controls. CrowdStrike is used where it fits." },
      { icon: "managed-it", title: "Local market knowledge", text: "We work with Saudi organisations every day and design around how they operate." },
      { icon: "it-deployment", title: "End-to-end service", text: "Assessment, rollout and support from one team, so nothing falls between suppliers." },
      { icon: "system-integration", title: "A Saudi-focused approach", text: "Planning designed with Saudi NCA requirements in mind, where they apply." },
    ],
  },
  process: {
    eyebrow: "Security lifecycle",
    headline: "How we work with",
    highlight: "CrowdStrike.",
    paragraph: "Every security project follows the same disciplined loop, whichever brand fits best.",
    steps: [
      { number: 1, illustration: "assess", title: "Assess", text: "We review your devices, risks and existing controls before recommending anything." },
      { number: 2, illustration: "specify", title: "Design", text: "We plan policies and rollout waves, compare options across brands and document the design." },
      { number: 3, illustration: "deploy", title: "Deploy", text: "Agent rollout in stages with minimal disruption, tested and documented." },
      { number: 4, illustration: "support", title: "Monitor and support", text: "Policy tuning, updates and a local team that answers when you call." },
    ],
    note: "Whatever is specified, CrowdStrike follows the same lifecycle we apply to every security platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about CrowdStrike.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for CrowdStrike projects?",
        answer: "We plan policies and rollout waves, roll out the agent in stages, test each stage and document the design. We recommend CrowdStrike where it fits your team and risks.",
      },
      {
        question: "Do we need Falcon Complete, or can we run Falcon ourselves?",
        answer: "Falcon Complete is round-the-clock monitoring and response delivered as a service, for teams that cannot staff a full security operations room. If you have analysts, Falcon Insight XDR gives them detection and response tools. We help you choose.",
      },
      {
        question: "How is the agent rolled out without disrupting users?",
        answer: "We roll the agent out in stages after planning policies and rollout waves, so disruption stays minimal. Each stage is tested and documented before the next one starts.",
      },
      {
        question: "What do you look at before recommending CrowdStrike?",
        answer: "We review your devices, risks and existing controls before recommending anything. We then compare options across brands, so CrowdStrike is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers policy tuning, updates and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Considering CrowdStrike?", title: "Talk to our team about CrowdStrike in Saudi Arabia." },
  seo: {
    title: "CrowdStrike | Cybersecurity | OVEEQ Saudi Arabia",
    description: "Endpoint, identity and cloud protection from the CrowdStrike Falcon platform, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
