import type { Vendor } from "../../lib/content/types";

/**
 * Synology. All copy is original OVEEQ wording; product names were checked against the vendor's official website.
 * TODO(client): confirm the exact Synology partnership status and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check Synology's brand and logo usage guidelines.
 * TODO(client): confirm the product families and platform names (checked against synology.com: DiskStation, Active Backup for Business, Surveillance Station, C2). No model numbers are listed; BeeStation could not be confirmed and is omitted.
 * TODO(client): confirm that OVEEQ offers all four families, the NCA wording and the vendor-independence claim.
 * TODO(client): supply the images listed in docs/vendor-assets-checklist.md and confirm the licence. Until then placeholder panels are shown.
 * TODO(client): re-checked against synology.com on 2026-12-08: the site lists NAS series (PAS, FS, HD, SA, XS+/XS, Plus, Value, J, UC), DVA Series NVRs, ActiveProtect appliances, BeeStation and DSM 7.4. Active Backup for Business, C2 and Surveillance Station were not on the pages read and are kept from the earlier check. Confirm which series OVEEQ supplies.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const synology: Vendor = {
  slug: "synology",
  category: "infrastructure",
  order: 4,
  name: "Synology",
  logo: {
    src: "/assets/logos/partners/synology.svg",
    alt: "Synology",
    treatment: "white",
  },
  theme: {
    accent: "#b6b6b6",
    accentLight: "#b6b6b6",
    deep: "#14161a",
    glow: "#b6b6b6",
    tint: "#f5f5f5",
    ink: "#8c8c8c",
    inkOnDark: "#b6b6b6",
    btnFrom: "#b6b6b6",
    btnTo: "#b6b6b6",
    onAccent: "#04060f",
  },
  hero: {
    eyebrow: "Infrastructure & Hardware",
    headline: {
      highlight: "Synology",
      after: "Practical storage and backup",
    },
    paragraph: "Synology DiskStation NAS gives growing organisations shared storage, backup and video surveillance on one system that is simple to run.",
    stats: [
      {
        value: "4",
        label: "Product families",
      },
      {
        value: "4",
        label: "Delivery steps",
      },
      {
        value: "100%",
        label: "Vendor independent",
      },
    ],
  },
  intro: {
    eyebrow: "Synology in Saudi Arabia",
    headline: "Synology, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support Synology storage and backup for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who specify, deploy and support Synology.",
      },
      {
        icon: "data-analytics",
        title: "Sized to your data",
        text: "Chosen around how much you store and how fast it grows.",
      },
      {
        icon: "managed-it",
        title: "One accountable team",
        text: "The same team designs, deploys and supports it.",
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Synology is recommended only where it fits your design.",
      },
    ],
    image: {
      src: "/vendors/synology/intro-v2.webp",
      width: 1376,
      height: 1143,
      alt: "Illustration of a Synology-style NAS with backup and surveillance symbols",
    },
    pills: [],
  },
  productFamilies: [
    {
      slug: "nas-storage",
      title: "NAS and enterprise storage",
      text: "Shared file storage for teams and branches, from entry-level to all-flash enterprise systems, sized to your data and growth.",
      icon: "servers-storage",
      tags: ["Plus, Value and J Series", "XS+, SA and FS Series", "DSM"],
      image: {
        src: "/vendors/synology/families/nas-storage.webp",
        alt: "Desktop NAS with several drive bays",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "backup",
      title: "Backup",
      text: "Protect PCs, servers and virtual machines on one system, with copies kept off-site where needed.",
      icon: "disaster-recovery",
      tags: ["ActiveProtect appliances", "Active Backup for Business", "C2 cloud backup"],
      image: {
        src: "/vendors/synology/families/backup.webp",
        alt: "Servers and laptops backing up to a NAS",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "surveillance",
      title: "Surveillance",
      text: "Record and review IP camera footage on storage you already manage, or on an AI-powered network video recorder.",
      icon: "communication",
      tags: ["Surveillance Station", "DVA Series NVR", "IP cameras"],
      image: {
        src: "/vendors/synology/families/surveillance.webp",
        alt: "IP camera and a monitor showing several video feeds",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "setup-support",
      title: "Setup and support",
      text: "Installation, configuration and handover, with a local team that answers when you call.",
      icon: "managed-it",
      tags: ["Installation", "Migration", "Ongoing support"],
      image: {
        src: "/vendors/synology/families/setup-support.webp",
        alt: "Engineer configuring a NAS in an equipment room",
        width: 800,
        height: 600,
      },
    },
  ],
  featuredPlatforms: {
    eyebrow: "Featured Synology platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the Synology platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Storage",
        name: "DiskStation NAS",
        text: ["Desktop and rack NAS for file sharing and virtual machines"],
        image: {
          art: "nas",
        },
        topic: "Synology DiskStation",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Backup",
        name: "Active Backup for Business",
        text: ["Centralised backup of PCs, servers and virtual machines"],
        image: {
          art: "backup",
        },
        topic: "Synology Active Backup for Business",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Video",
        name: "Surveillance Station",
        text: ["Recording and management for IP cameras"],
        image: {
          art: "surveillance",
        },
        topic: "Synology Surveillance Station",
        cta: "Talk to us",
        verified: true,
      },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Synology technology is only part of the answer. How it is chosen, deployed and supported matters just as much.",
    cards: [
      {
        icon: "cyber-consulting",
        featured: true,
        title: "Local market knowledge",
        text: "We work with Saudi organisations every day and design around how they operate.",
      },
      {
        icon: "it-deployment",
        title: "End-to-end service",
        text: "Specification, deployment and ongoing support from one team, so nothing falls between suppliers.",
      },
      {
        icon: "managed-it",
        title: "A Saudi-focused approach",
        text: "Planning that takes account of Saudi requirements, including NCA obligations where they apply.",
      },
    ],
  },
  process: {
    eyebrow: "How we work",
    headline: "How we work with",
    highlight: "Synology.",
    paragraph: "Every infrastructure project follows the same disciplined path, whichever brand fits best.",
    steps: [
      {
        number: 1,
        illustration: "assess",
        title: "Assess",
        text: "We review your data, users, backup needs and retention requirements before recommending anything.",
      },
      {
        number: 2,
        illustration: "specify",
        title: "Specify",
        text: "We size the storage and backup design, compare options across brands, and document it.",
      },
      {
        number: 3,
        illustration: "deploy",
        title: "Deploy",
        text: "Installation, configuration and data migration with minimal disruption, tested and fully documented.",
      },
      {
        number: 4,
        illustration: "support",
        title: "Support",
        text: "Monitoring, updates and lifecycle management, and a local team that answers when you call.",
      },
    ],
    note: "Whatever is specified, Synology is documented, tested and handed over with the same process we apply to every platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Synology.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for Synology projects?",
        answer: "We size the storage and backup design to your data and growth, then install, configure and migrate data with minimal disruption. We document the result and support it with a local team.",
      },
      {
        question: "How do we choose between Synology NAS series?",
        answer: "Synology covers entry-level to all-flash enterprise systems. We size against your data, your growth and the workloads you run, then recommend the series that fits rather than the biggest one.",
      },
      {
        question: "Can one Synology system handle backup and camera recording?",
        answer: "Synology offers Active Backup for Business for PCs, servers and virtual machines, and Surveillance Station for IP cameras. We check capacity for each job before we put them on the same system.",
      },
      {
        question: "What do you look at before recommending Synology?",
        answer: "We review your data, users, backup needs and retention requirements before recommending anything. We then compare options across brands, so Synology is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers monitoring, updates and lifecycle management, and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: {
    tag: "Considering Synology?",
    title: "Talk to our Synology specialists in Saudi Arabia.",
  },
  seo: {
    title: "Synology | Infrastructure & Hardware | OVEEQ Saudi Arabia",
    description: "NAS storage, backup and surveillance from Synology, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
