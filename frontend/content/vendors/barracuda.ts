import type { Vendor } from "../../lib/content/types";

/**
 * Barracuda. All copy is original OVEEQ wording; no external assets.
 * TODO(client): confirm the exact Barracuda relationship and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check Barracuda's brand and logo usage guidelines for the hero logo.
 * TODO(client): product names were read from barracuda.com on 2026-12-05 (Barracuda Email Protection, Data Protection, Network Protection with SecureEdge and CloudGen Firewall, Application Protection, Managed XDR). Whether any of these is legacy or end-of-sale could not be confirmed.
 * TODO(client): confirm each coverage level and each threat-to-control sentence ("helps address" wording only).
 * TODO(client): confirm that OVEEQ offers all five families, the Riyadh team and vendor-independence statements, and the NCA wording ("designed with ... in mind"; no compliance claim is made).
 * TODO(client): re-checked against barracuda.com on 2026-12-08: current names confirmed (Email Protection, CloudGen Firewall, SecureEdge, Application Protection, Data Protection and Barracuda Managed XDR). No change was needed to the product names on this page.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const barracuda: Vendor = {
  slug: "barracuda",
  category: "cybersecurity",
  order: 8,
  name: "Barracuda",
  logo: { src: "/assets/logos/partners/barracuda-v2.png", darkSrc: "/assets/logos/partners/barracuda-on-dark-v2.png", alt: "Barracuda", treatment: "original" },
  theme: { accent: "#1375ba", accentLight: "#4c9adc", deep: "#001c34", glow: "#4198e0", tint: "#f0f8ff", ink: "#0d72b7", inkOnDark: "#358ed4", btnFrom: "#1f7dc2", btnTo: "#4799dc", onAccent: "#04060f", glowStrength: 18 },
  hero: {
    eyebrow: "Cybersecurity",
    headline: { highlight: "Barracuda", after: "Email, firewall and web application security" },
    paragraph: "Email, network, application and data protection from Barracuda, specified and supported by our Riyadh team for Saudi organisations.",
    stats: [
      { value: "5", label: "Product families" },
      { value: "4", label: "Delivery steps" },
      { value: "100%", label: "Vendor independent" },
    ],
  },
  intro: {
    eyebrow: "Barracuda in Saudi Arabia",
    headline: "Barracuda, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support Barracuda security for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      { icon: "cyber-consulting", title: "Riyadh-based team", text: "Local engineers who specify, deploy and support Barracuda." },
      { icon: "data-analytics", title: "Straightforward to run", text: "Protection of mail, edges and data without needless complexity." },
      { icon: "managed-it", title: "Vendor independent", text: "Recommended only where it fits your design." },
    ],
    pills: [],
  },
  coverage: [
    { domain: "network", icon: "networking", label: "Network", level: "core" },
    { domain: "endpoint", icon: "endpoint", label: "Endpoint", level: "supported" },
    { domain: "cloud", icon: "cloud-services", label: "Cloud", level: "supported" },
    { domain: "identity", icon: "identity", label: "Identity", level: "supported" },
    { domain: "email", icon: "email", label: "Email", level: "core" },
    { domain: "data", icon: "data-shield", label: "Data", level: "core" },
  ],
  productFamilies: [
    {
      slug: "email-protection",
      title: "Email protection",
      text: "Defence against phishing, impersonation and account takeover, with options for domain protection and encryption.",
      icon: "communication",
      tags: ["Barracuda Email Protection", "Domain fraud protection", "Email encryption"],
    },
    {
      slug: "data-protection",
      title: "Data protection",
      text: "Backup and recovery for on-site systems and for cloud mailboxes and files, so a loss or an attack is recoverable.",
      icon: "disaster-recovery",
      tags: ["Barracuda Data Protection", "Backup", "Cloud-to-cloud backup"],
    },
    {
      slug: "network-protection",
      title: "Network protection",
      text: "Firewalls and secure connectivity that link sites and remote users with the protection built in.",
      icon: "security-appliances",
      tags: ["CloudGen Firewall", "SecureEdge", "Secure SD-WAN"],
    },
    {
      slug: "application-protection",
      title: "Application protection",
      text: "Protection for public-facing web applications and the APIs behind them.",
      icon: "cyber-software",
      tags: ["Web Application Firewall", "WAF-as-a-Service", "API protection"],
    },
    {
      slug: "managed-xdr",
      title: "Managed XDR",
      text: "Security monitoring delivered as a service, for teams that cannot staff a round-the-clock operations room.",
      icon: "security-ops",
      tags: ["Barracuda Managed XDR", "Endpoint security", "Vulnerability management"],
    },
  ],
  threatMap: {
    eyebrow: "Threat to control",
    headline: "From common threats",
    highlight: "to the right control.",
    paragraph: "Pick a threat to see the kind of control that helps address it, and where Barracuda fits.",
    items: [
      { threat: "Phishing and account takeover", control: "Email protection", text: "Barracuda Email Protection helps address phishing and impersonation by inspecting mail and watching for account takeover signs." },
      { threat: "Data loss and ransomware", control: "Backup and recovery", text: "Barracuda Data Protection helps address data loss by keeping recoverable copies of on-site and cloud data." },
      { threat: "Attacks on web applications", control: "Web application firewall", text: "Barracuda Application Protection helps address common web attacks by filtering traffic before it reaches your applications." },
      { threat: "Attacks on the network edge", control: "Network firewall and secure access", text: "CloudGen Firewall and SecureEdge help address unwanted traffic by inspecting it at each site and for remote users." },
    ],
  },
  featuredPlatforms: {
    eyebrow: "Featured Barracuda platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      { kind: "Email security", name: "Barracuda Email Protection", text: ["Phishing, impersonation and domain protection"], image: { art: "email-security" }, topic: "Barracuda Email Protection", cta: "Talk to us", verified: true },
      { kind: "Network security", name: "Barracuda Network Protection", text: ["CloudGen Firewall and SecureEdge"], image: { art: "firewall" }, topic: "Barracuda Network Protection", cta: "Talk to us", verified: true },
      { kind: "Application security", name: "Barracuda Application Protection", text: ["Web application and API protection"], image: { art: "web-app" }, topic: "Barracuda Application Protection", cta: "Talk to us", verified: true },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Simple tools still need to be set up well and checked regularly. That is where we come in.",
    cards: [
      { icon: "cyber-consulting", featured: true, title: "Risk-first selection", text: "We start from your risks, then choose controls. Barracuda is used where it fits." },
      { icon: "managed-it", title: "Local market knowledge", text: "We work with Saudi organisations every day and design around how they operate." },
      { icon: "it-deployment", title: "End-to-end service", text: "Assessment, deployment and support from one team, so nothing falls between suppliers." },
      { icon: "system-integration", title: "A Saudi-focused approach", text: "Planning designed with Saudi NCA requirements in mind, where they apply." },
    ],
  },
  process: {
    eyebrow: "Security lifecycle",
    headline: "How we work with",
    highlight: "Barracuda.",
    paragraph: "Every security project follows the same disciplined loop, whichever brand fits best.",
    steps: [
      { number: 1, illustration: "assess", title: "Assess", text: "We review your mail, edges, applications and data before recommending anything." },
      { number: 2, illustration: "specify", title: "Design", text: "We map controls to your risks, compare options across brands and document the design." },
      { number: 3, illustration: "deploy", title: "Deploy", text: "Installation, configuration and migration with minimal disruption, tested and documented." },
      { number: 4, illustration: "support", title: "Monitor and support", text: "Policy tuning, updates and a local team that answers when you call." },
    ],
    note: "Whatever is specified, Barracuda follows the same lifecycle we apply to every security platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Barracuda.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for Barracuda projects?",
        answer: "We map controls to your risks, compare options across brands and document the design. We then install, configure and migrate with minimal disruption, and support it afterwards.",
      },
      {
        question: "Which Barracuda area should we start with?",
        answer: "We work across email, data, network and application protection, and managed XDR. We map them to your risks and start with the area that closes your biggest gap.",
      },
      {
        question: "Can Barracuda back up cloud mailboxes and files?",
        answer: "Barracuda Data Protection covers on-site systems as well as cloud mailboxes and files, so a loss or an attack is recoverable. We confirm what you need covered during the assessment.",
      },
      {
        question: "What do you look at before recommending Barracuda?",
        answer: "We review your mail, edges, applications and data before recommending anything. We then compare options across brands, so Barracuda is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers policy tuning, updates and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Considering Barracuda?", title: "Talk to our team about Barracuda in Saudi Arabia." },
  seo: {
    title: "Barracuda | Cybersecurity | OVEEQ Saudi Arabia",
    description: "Email, network, application and data protection from Barracuda, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
