import type { Vendor } from "../../lib/content/types";

/**
 * BeyondTrust. All copy is original OVEEQ wording; no external assets.
 * TODO(client): confirm the exact BeyondTrust relationship and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check BeyondTrust's brand and logo usage guidelines for the hero logo.
 * TODO(client): PRODUCT NAMES NOT VERIFIED. beyondtrust.com refused automated access (HTTP 403) on 2026-12-05, so no product name could be checked. The four families below use descriptive names, not product names. Please supply the current official product names (the old data used Password Safe, Privileged Remote Access and Endpoint Privilege Management) and the three featured platforms are marked "Placeholder" until you do.
 * TODO(client): coverage levels are cautious guesses from the product areas (privileged access = identity). Please confirm every level, and each threat-to-control sentence ("helps address" wording only).
 * TODO(client): confirm that OVEEQ offers all four families, the Riyadh team and vendor-independence statements, and the NCA wording ("designed with ... in mind"; no compliance claim is made).
 * TODO(client): re-checked against beyondtrust.com on 2026-12-08: Password Safe, Privileged Remote Access, Endpoint Privilege Management, Identity Security Insights, Entitle, Remote Support and Active Directory Bridge are current product names. Entitle, Remote Support and Active Directory Bridge are not listed here: confirm whether OVEEQ offers them.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const beyondtrust: Vendor = {
  slug: "beyondtrust",
  category: "cybersecurity",
  order: 7,
  name: "BeyondTrust",
  logo: { src: "/assets/logos/partners/beyondtrust-v2.png", alt: "BeyondTrust", treatment: "original" },
  theme: { accent: "#ed5d2e", accentLight: "#fe9879", deep: "#23100a", glow: "#ed5d2e", tint: "#fff4f1", ink: "#c53d04", inkOnDark: "#ed5d2e", btnFrom: "#ed5d2e", btnTo: "#fd8864", onAccent: "#04060f", glowStrength: 11 },
  hero: {
    eyebrow: "Cybersecurity",
    headline: { highlight: "BeyondTrust", after: "Privileged access management" },
    paragraph: "Control and review privileged accounts, remote access and local admin rights with BeyondTrust, specified and supported by our Riyadh team.",
    stats: [
      { value: "4", label: "Product families" },
      { value: "4", label: "Delivery steps" },
      { value: "100%", label: "Vendor independent" },
    ],
  },
  intro: {
    eyebrow: "BeyondTrust in Saudi Arabia",
    headline: "BeyondTrust, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support BeyondTrust privileged access for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      { icon: "cyber-consulting", title: "Riyadh-based team", text: "Local engineers who specify, deploy and support the platform." },
      { icon: "data-analytics", title: "Sized to your admins", text: "Designed around who holds privileged access today." },
      { icon: "managed-it", title: "Vendor independent", text: "Recommended only where it fits your design." },
    ],
    pills: [],
  },
  coverage: [
    { domain: "network", icon: "networking", label: "Network", level: "not-offered" },
    { domain: "endpoint", icon: "endpoint", label: "Endpoint", level: "supported" },
    { domain: "cloud", icon: "cloud-services", label: "Cloud", level: "not-offered" },
    { domain: "identity", icon: "identity", label: "Identity", level: "core" },
    { domain: "email", icon: "email", label: "Email", level: "not-offered" },
    { domain: "data", icon: "data-shield", label: "Data", level: "not-offered" },
  ],
  productFamilies: [
    {
      slug: "privileged-passwords",
      title: "Privileged password management",
      text: "A vault for privileged credentials, with rotation and session monitoring so shared admin passwords stop being shared.",
      icon: "cyber-consulting",
      tags: ["Password Safe", "Credential vaulting", "Session monitoring"],
    },
    {
      slug: "privileged-remote-access",
      title: "Privileged remote access",
      text: "Secure, recorded remote access for administrators and outside vendors, without handing out network access.",
      icon: "networking",
      tags: ["Privileged Remote Access", "Vendor access", "Session recording"],
    },
    {
      slug: "endpoint-privilege",
      title: "Endpoint privilege management",
      text: "Remove local admin rights from everyday users without stopping them from doing their work.",
      icon: "workstations",
      tags: ["Endpoint Privilege Management", "Least privilege", "Application rules"],
    },
    {
      slug: "audit-reporting",
      title: "Audit and reporting",
      text: "Session records and reports that show who accessed what, and when.",
      icon: "data-analytics",
      tags: ["Identity Security Insights", "Session records", "Activity reports"],
    },
  ],
  threatMap: {
    eyebrow: "Threat to control",
    headline: "From common threats",
    highlight: "to the right control.",
    paragraph: "Pick a threat to see the kind of control that helps address it, and where BeyondTrust fits.",
    items: [
      { threat: "Shared or stolen admin passwords", control: "Privileged credential vaulting", text: "A password vault helps address shared and stale admin credentials by storing, rotating and checking out privileged passwords." },
      { threat: "Risky third-party access", control: "Privileged remote access", text: "Privileged remote access helps address vendor risk by giving outside engineers recorded, time-limited access to specific systems." },
      { threat: "Malware running with admin rights", control: "Endpoint privilege management", text: "Removing local admin rights helps address the damage malware can do when a user account is compromised." },
    ],
  },
  featuredPlatforms: {
    eyebrow: "Featured BeyondTrust platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the areas we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      { kind: "Privileged access", name: "Password Safe", text: ["Vaulting, rotation and session recording for privileged credentials"], image: { art: "mfa" }, topic: "BeyondTrust Password Safe", cta: "Talk to us", verified: false },
      { kind: "Privileged access", name: "Privileged Remote Access", text: ["Recorded access for admins and outside vendors"], image: { art: "zero-trust" }, topic: "BeyondTrust Privileged Remote Access", cta: "Talk to us", verified: false },
      { kind: "Privileged access", name: "Endpoint Privilege Management", text: ["Least privilege on user devices"], image: { art: "endpoint" }, topic: "BeyondTrust Endpoint Privilege Management", cta: "Talk to us", verified: false },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Privileged access projects succeed when they fit how administrators really work. We plan for that first.",
    cards: [
      { icon: "cyber-consulting", featured: true, title: "Risk-first selection", text: "We start from where privileged access sits today, then choose controls. BeyondTrust is used where it fits." },
      { icon: "managed-it", title: "Local market knowledge", text: "We work with Saudi organisations every day and design around how they operate." },
      { icon: "it-deployment", title: "End-to-end service", text: "Assessment, deployment and support from one team, so nothing falls between suppliers." },
      { icon: "system-integration", title: "A Saudi-focused approach", text: "Planning designed with Saudi NCA requirements in mind, where they apply." },
    ],
  },
  process: {
    eyebrow: "Security lifecycle",
    headline: "How we work with",
    highlight: "BeyondTrust.",
    paragraph: "Every security project follows the same disciplined loop, whichever brand fits best.",
    steps: [
      { number: 1, illustration: "assess", title: "Assess", text: "We find where privileged accounts and admin rights exist before recommending anything." },
      { number: 2, illustration: "specify", title: "Design", text: "We plan vaulting, access and privilege rules, compare options across brands and document the design." },
      { number: 3, illustration: "deploy", title: "Deploy", text: "Rollout in stages with minimal disruption to administrators, tested and documented." },
      { number: 4, illustration: "support", title: "Monitor and support", text: "Policy reviews, updates and a local team that answers when you call." },
    ],
    note: "Whatever is specified, BeyondTrust follows the same lifecycle we apply to every security platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about BeyondTrust.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for BeyondTrust projects?",
        answer: "We plan vaulting, access and privilege rules, compare options across brands and document the design. We roll it out in stages with minimal disruption to administrators, and support it afterwards.",
      },
      {
        question: "Where do we start with privileged access?",
        answer: "Common starting points are a vault for privileged credentials (Password Safe), recorded remote access for administrators and vendors (Privileged Remote Access), and removing local admin rights (Endpoint Privilege Management). We plan the order around your risks.",
      },
      {
        question: "Will this slow our administrators down?",
        answer: "We roll out in stages with minimal disruption to administrators, test each stage and document it. Endpoint privilege rules are designed so everyday users can keep doing their work.",
      },
      {
        question: "What do you look at before recommending BeyondTrust?",
        answer: "We find where privileged accounts and admin rights exist before recommending anything. We then compare options across brands, so BeyondTrust is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers policy reviews, updates and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Considering BeyondTrust?", title: "Talk to our team about BeyondTrust in Saudi Arabia." },
  seo: {
    title: "BeyondTrust | Cybersecurity | OVEEQ Saudi Arabia",
    description: "Control and review privileged accounts, remote access and local admin rights with BeyondTrust, specified and supported by our Riyadh team.",
  },
};
