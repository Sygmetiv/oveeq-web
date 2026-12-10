import type { Vendor } from "../../lib/content/types";

/**
 * Fortinet. All copy is original OVEEQ wording; no external assets.
 * TODO(client): confirm the exact Fortinet relationship and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check Fortinet's brand and logo usage guidelines for the hero logo.
 * TODO(client): product names were read from fortinet.com on 2026-12-05 (FortiGate, FortiSASE, FortiManager, FortiAnalyzer, FortiEDR, FortiMail, FortiSIEM). Part of that reading was a machine summary, so please re-check FortiSASE, FortiManager and FortiSIEM against the site. "Security Fabric" could not be confirmed as a product name and is left out.
 * TODO(client): confirm each coverage level and each threat-to-control sentence ("helps address" wording only).
 * TODO(client): confirm that OVEEQ offers all five families, the Riyadh team and vendor-independence statements, and the NCA wording ("designed with ... in mind"; no compliance claim is made).
 * TODO(client): re-checked against fortinet.com on 2026-12-08: current names confirmed (FortiGate, FortiSASE, FortiSwitch, FortiAP, FortiAnalyzer, FortiSIEM, FortiEDR/XDR, FortiMail, FortiWeb, FortiNAC, FortiAuthenticator, FortiManager and the Security Fabric). No change was needed to the product names on this page.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const fortinet: Vendor = {
  slug: "fortinet",
  category: "cybersecurity",
  order: 3,
  name: "Fortinet",
  logo: { src: "/assets/logos/partners/fortinet.svg", alt: "Fortinet", treatment: "original" },
  theme: { accent: "#ee3124", accentLight: "#fc7f6e", deep: "#240f0d", glow: "#fe4434", tint: "#fff4f2", ink: "#da1008", inkOnDark: "#f93e2f", btnFrom: "#bb1009", btnTo: "#e03023", onAccent: "#ffffff", glowStrength: 11 },
  hero: {
    eyebrow: "Cybersecurity",
    headline: { highlight: "Fortinet", after: "Network security and secure SD-WAN" },
    paragraph: "Firewalls, secure SD-WAN and connected security tools from Fortinet, specified and supported by our Riyadh team for Saudi organisations.",
    stats: [
      { value: "5", label: "Product families" },
      { value: "4", label: "Delivery steps" },
      { value: "100%", label: "Vendor independent" },
    ],
  },
  intro: {
    eyebrow: "Fortinet in Saudi Arabia",
    headline: "Fortinet, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support Fortinet security for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      { icon: "cyber-consulting", title: "Riyadh-based team", text: "Local engineers who specify, deploy and support Fortinet." },
      { icon: "data-analytics", title: "Sized to your sites", text: "Designed around your locations, traffic and growth." },
      { icon: "managed-it", title: "Vendor independent", text: "Recommended only where it fits your design." },
    ],
    pills: [],
  },
  coverage: [
    { domain: "network", icon: "networking", label: "Network", level: "core" },
    { domain: "endpoint", icon: "endpoint", label: "Endpoint", level: "supported" },
    { domain: "cloud", icon: "cloud-services", label: "Cloud", level: "core" },
    { domain: "identity", icon: "identity", label: "Identity", level: "supported" },
    { domain: "email", icon: "email", label: "Email", level: "supported" },
    { domain: "data", icon: "data-shield", label: "Data", level: "supported" },
  ],
  productFamilies: [
    {
      slug: "network-firewall",
      title: "Network firewall",
      text: "Firewalls in hardware, virtual and cloud forms that protect your sites and data centres with consistent policy.",
      icon: "security-appliances",
      tags: ["FortiGate", "Intrusion prevention", "Web filtering"],
    },
    {
      slug: "sd-wan-sase",
      title: "Secure SD-WAN and SASE",
      text: "Connect branches and remote users securely, with the security built into the connection.",
      icon: "networking",
      tags: ["FortiSASE", "Secure SD-WAN", "Zero trust access"],
    },
    {
      slug: "management-analytics",
      title: "Management and analytics",
      text: "Central policy, logging and reporting, so many devices can be run as one estate.",
      icon: "data-analytics",
      tags: ["FortiManager", "FortiAnalyzer", "Central reporting"],
    },
    {
      slug: "endpoint-email",
      title: "Endpoint and email",
      text: "Protection for devices and mailboxes, the two places most attacks begin.",
      icon: "cyber-software",
      tags: ["FortiEDR", "FortiMail", "Workspace security"],
    },
    {
      slug: "security-operations",
      title: "Security operations",
      text: "Collect and correlate security events so your team can see and respond to what matters.",
      icon: "security-ops",
      tags: ["FortiSIEM", "Event correlation", "Managed options"],
    },
  ],
  threatMap: {
    eyebrow: "Threat to control",
    headline: "From common threats",
    highlight: "to the right control.",
    paragraph: "Pick a threat to see the kind of control that helps address it, and where Fortinet fits.",
    items: [
      { threat: "Attacks on the network edge", control: "Next-generation firewalling", text: "FortiGate helps address unwanted traffic and exposed services by applying inspection and policy at the edge of each site." },
      { threat: "Phishing and malicious email", control: "Email security", text: "FortiMail helps address phishing and malicious attachments by filtering mail before it reaches your users." },
      { threat: "Threats that reach a device", control: "Endpoint detection and response", text: "FortiEDR helps address threats on devices by detecting suspicious behaviour and supporting a scripted response." },
      { threat: "Too many separate logs", control: "Central logging and analytics", text: "FortiAnalyzer and FortiSIEM help address scattered logs by bringing events into one place for review." },
    ],
  },
  featuredPlatforms: {
    eyebrow: "Featured Fortinet platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      { kind: "Firewall", name: "FortiGate", text: ["Next-generation firewalls for sites and data centres"], image: { art: "firewall" }, topic: "Fortinet FortiGate", cta: "Talk to us", verified: true },
      { kind: "Secure access", name: "FortiSASE", text: ["Cloud-delivered secure access for remote users"], image: { art: "sase" }, topic: "Fortinet FortiSASE", cta: "Talk to us", verified: true },
      { kind: "Email security", name: "FortiMail", text: ["Email and workspace security against phishing"], image: { art: "email-security" }, topic: "Fortinet FortiMail", cta: "Talk to us", verified: true },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Fortinet covers a lot of ground. Choosing the right parts, and running them well, is where the value is.",
    cards: [
      { icon: "cyber-consulting", featured: true, title: "Risk-first selection", text: "We start from your risks, then choose controls. Fortinet is used where it fits." },
      { icon: "managed-it", title: "Local market knowledge", text: "We work with Saudi organisations every day and design around how they operate." },
      { icon: "it-deployment", title: "End-to-end service", text: "Assessment, deployment and support from one team, so nothing falls between suppliers." },
      { icon: "system-integration", title: "A Saudi-focused approach", text: "Planning designed with Saudi NCA requirements in mind, where they apply." },
    ],
  },
  process: {
    eyebrow: "Security lifecycle",
    headline: "How we work with",
    highlight: "Fortinet.",
    paragraph: "Every security project follows the same disciplined loop, whichever brand fits best.",
    steps: [
      { number: 1, illustration: "assess", title: "Assess", text: "We review your sites, traffic and existing controls before recommending anything." },
      { number: 2, illustration: "specify", title: "Design", text: "We size the firewall and connectivity design, compare options across brands and document it." },
      { number: 3, illustration: "deploy", title: "Deploy", text: "Installation, configuration and migration with minimal disruption, tested and documented." },
      { number: 4, illustration: "support", title: "Monitor and support", text: "Policy tuning, firmware updates and a local team that answers when you call." },
    ],
    note: "Whatever is specified, Fortinet follows the same lifecycle we apply to every security platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Fortinet.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for Fortinet projects?",
        answer: "We size the firewall and connectivity design, compare options across brands, then install, configure and migrate with minimal disruption. We test and document it, and support it afterwards.",
      },
      {
        question: "Which FortiGate form do we need?",
        answer: "FortiGate firewalls come in hardware, virtual and cloud forms with consistent policy. We choose by where your traffic flows: your sites, your data centre or your cloud.",
      },
      {
        question: "Can many Fortinet devices be managed as one?",
        answer: "FortiManager and FortiAnalyzer provide central policy, logging and reporting, so many devices can be run as one estate. We check whether the size of your estate justifies it.",
      },
      {
        question: "What do you look at before recommending Fortinet?",
        answer: "We review your sites, traffic and existing controls before recommending anything. We then compare options across brands, so Fortinet is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers policy tuning, firmware updates and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Considering Fortinet?", title: "Talk to our team about Fortinet in Saudi Arabia." },
  seo: {
    title: "Fortinet | Cybersecurity | OVEEQ Saudi Arabia",
    description: "Firewalls, secure SD-WAN and connected security tools from Fortinet, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
