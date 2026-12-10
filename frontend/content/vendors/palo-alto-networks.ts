import type { Vendor } from "../../lib/content/types";

/**
 * Palo Alto Networks. All copy is original OVEEQ wording; no external assets.
 * TODO(client): confirm the exact Palo Alto Networks relationship and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check Palo Alto Networks' brand and logo usage guidelines for the hero logo.
 * TODO(client): product names were read from paloaltonetworks.com on 2026-12-05 (Strata Network Security Platform, Prisma SASE, Cortex Cloud, Cortex XDR, Cortex XSIAM). "Prisma Cloud" and "Next-Generation Firewalls" were not found on the pages read, so they are left out. "Idira" (identity) is on the site but not used; confirm whether to add it.
 * TODO(client): confirm each coverage level and each threat-to-control sentence ("helps address" wording only).
 * TODO(client): confirm that OVEEQ offers all five families, the Riyadh team and vendor-independence statements, and the NCA wording ("designed with ... in mind"; no compliance claim is made).
 * TODO(client): re-checked against paloaltonetworks.com on 2026-12-08: current names confirmed (Strata, Prisma (Prisma Access, Prisma Cloud, Prisma SD-WAN) and Cortex (XDR, XSIAM, Cortex Cloud, XSOAR)). No change was needed to the product names on this page.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const paloAltoNetworks: Vendor = {
  slug: "palo-alto-networks",
  category: "cybersecurity",
  order: 1,
  name: "Palo Alto Networks",
  logo: { src: "/assets/logos/partners/paloaltonetworks.svg", alt: "Palo Alto Networks", treatment: "original" },
  theme: { accent: "#f04e23", accentLight: "#fd9176", deep: "#24100b", glow: "#f55329", tint: "#fff4f1", ink: "#cb390d", inkOnDark: "#f04e23", btnFrom: "#f04e23", btnTo: "#fd8061", onAccent: "#04060f", glowStrength: 11 },
  hero: {
    eyebrow: "Cybersecurity",
    headline: { highlight: "Palo Alto Networks", after: "Firewalls, SASE and security operations" },
    paragraph: "Network, cloud and security operations platforms from Palo Alto Networks, specified and supported by our Riyadh team for Saudi organisations.",
    stats: [
      { value: "5", label: "Product families" },
      { value: "4", label: "Delivery steps" },
      { value: "100%", label: "Vendor independent" },
    ],
  },
  intro: {
    eyebrow: "Palo Alto Networks in Saudi Arabia",
    headline: "Palo Alto Networks, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support Palo Alto Networks security for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      { icon: "cyber-consulting", title: "Riyadh-based team", text: "Local engineers who specify, deploy and support the platform." },
      { icon: "data-analytics", title: "Sized to your risks", text: "Controls chosen around your risks, sites and users." },
      { icon: "managed-it", title: "Vendor independent", text: "Recommended only where it fits your design." },
    ],
    pills: [],
  },
  coverage: [
    { domain: "network", icon: "networking", label: "Network", level: "core" },
    { domain: "endpoint", icon: "endpoint", label: "Endpoint", level: "core" },
    { domain: "cloud", icon: "cloud-services", label: "Cloud", level: "core" },
    { domain: "identity", icon: "identity", label: "Identity", level: "core" },
    { domain: "email", icon: "email", label: "Email", level: "supported" },
    { domain: "data", icon: "data-shield", label: "Data", level: "supported" },
  ],
  productFamilies: [
    {
      slug: "network-security",
      title: "Network security",
      text: "Firewalls for sites, data centres and cloud edges under one policy model, sized to your traffic and your risks.",
      icon: "security-appliances",
      tags: ["Strata Network Security Platform", "Hardware and virtual firewalls", "Firewall as a service"],
    },
    {
      slug: "secure-access",
      title: "Secure access",
      text: "Secure connectivity for branches and remote users, delivered from the cloud.",
      icon: "networking",
      tags: ["Prisma SASE", "Secure SD-WAN", "Secure browser"],
    },
    {
      slug: "cloud-security",
      title: "Cloud security",
      text: "Posture, workload and application protection for the cloud environments you run.",
      icon: "cloud-services",
      tags: ["Cortex Cloud", "Cloud posture", "Runtime protection"],
    },
    {
      slug: "detection-response",
      title: "Detection and response",
      text: "Endpoint prevention with detection and response that draws signals from several sources together.",
      icon: "cyber-software",
      tags: ["Cortex XDR", "Endpoint prevention", "Endpoint data loss prevention"],
    },
    {
      slug: "security-operations",
      title: "Security operations",
      text: "A platform that brings alerts and data into one place so your analysts work from a single view.",
      icon: "security-ops",
      tags: ["Cortex XSIAM", "Managed XSIAM", "Security analytics"],
    },
  ],
  threatMap: {
    eyebrow: "Threat to control",
    headline: "From common threats",
    highlight: "to the right control.",
    paragraph: "Pick a threat to see the kind of control that helps address it, and where Palo Alto Networks fits.",
    items: [
      { threat: "Ransomware", control: "Endpoint prevention and response", text: "Cortex XDR helps address ransomware by preventing known threats on endpoints and supporting response when something gets through." },
      { threat: "Attacks on the network edge", control: "Next-generation firewalling", text: "Strata firewalls help address exposed services and unwanted traffic by applying one policy across sites and cloud edges." },
      { threat: "Unsafe remote access", control: "Cloud-delivered secure access", text: "Prisma SASE helps address risky connections from remote users and branches by routing traffic through consistent inspection." },
      { threat: "Cloud misconfiguration", control: "Cloud posture and runtime protection", text: "Cortex Cloud helps address exposed cloud resources by watching posture and workloads in one place." },
    ],
  },
  featuredPlatforms: {
    eyebrow: "Featured Palo Alto Networks platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      { kind: "Network security", name: "Strata Network Security Platform", text: ["Firewalls across hardware, virtual and cloud forms"], image: { art: "firewall" }, topic: "Palo Alto Networks Strata", cta: "Talk to us", verified: true },
      { kind: "Secure access", name: "Prisma SASE", text: ["Secure access for branches and remote users"], image: { art: "sase" }, topic: "Palo Alto Networks Prisma SASE", cta: "Talk to us", verified: true },
      { kind: "Detection and response", name: "Cortex XDR", text: ["Endpoint protection with detection and response"], image: { art: "endpoint" }, topic: "Palo Alto Networks Cortex XDR", cta: "Talk to us", verified: true },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "The platform is only part of the answer. How it is chosen, deployed and supported matters just as much.",
    cards: [
      { icon: "cyber-consulting", featured: true, title: "Risk-first selection", text: "We start from your risks, then choose controls. Palo Alto Networks is used where it fits." },
      { icon: "managed-it", title: "Local market knowledge", text: "We work with Saudi organisations every day and design around how they operate." },
      { icon: "it-deployment", title: "End-to-end service", text: "Assessment, deployment and support from one team, so nothing falls between suppliers." },
      { icon: "system-integration", title: "A Saudi-focused approach", text: "Planning designed with Saudi NCA requirements in mind, where they apply." },
    ],
  },
  process: {
    eyebrow: "Security lifecycle",
    headline: "How we work with",
    highlight: "Palo Alto Networks.",
    paragraph: "Every security project follows the same disciplined loop, whichever brand fits best.",
    steps: [
      { number: 1, illustration: "assess", title: "Assess", text: "We review your risks, assets and existing controls before recommending anything." },
      { number: 2, illustration: "specify", title: "Design", text: "We map controls to your risks, compare options across brands and document the design." },
      { number: 3, illustration: "deploy", title: "Deploy", text: "Installation, configuration and migration with minimal disruption, tested and documented." },
      { number: 4, illustration: "support", title: "Monitor and support", text: "Policy tuning, updates and a local team that answers when you call." },
    ],
    note: "Whatever is specified, Palo Alto Networks follows the same lifecycle we apply to every security platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Palo Alto Networks.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for Palo Alto Networks projects?",
        answer: "We map controls to your risks, compare options across brands, then design, deploy and support the solution. We recommend Palo Alto Networks where it fits and say so when it does not.",
      },
      {
        question: "Which Palo Alto Networks products do we actually need?",
        answer: "The range covers network security, secure access, cloud security, detection and response, and security operations. We start from your risks and obligations and propose only the parts that address them.",
      },
      {
        question: "How does a firewall or SASE migration work?",
        answer: "We plan the migration, install and configure the new design, test it and document it before cut-over, aiming for minimal disruption. You see the plan before anything changes.",
      },
      {
        question: "What do you look at before recommending Palo Alto Networks?",
        answer: "We review your risks, assets and existing controls before recommending anything. We then compare options across brands, so Palo Alto Networks is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers policy tuning, updates and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Considering Palo Alto Networks?", title: "Talk to our team about Palo Alto Networks in Saudi Arabia." },
  seo: {
    title: "Palo Alto Networks | Cybersecurity | OVEEQ Saudi Arabia",
    description: "Network, cloud and security operations platforms from Palo Alto Networks, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
