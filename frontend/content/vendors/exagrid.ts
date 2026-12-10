import type { Vendor } from "../../lib/content/types";

/**
 * ExaGrid. All copy is original OVEEQ wording; product names were checked against the vendor's official website.
 * TODO(client): confirm the exact ExaGrid partnership status and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check ExaGrid's brand and logo usage guidelines.
 * TODO(client): confirm the product families and platform names (checked against exagrid.com: Tiered Backup Storage, Retention Time-Lock, Auto Detect & Guard, backup application support). No appliance models are listed.
 * TODO(client): confirm the backup applications named on the "Backup software integration" family (Veeam, Commvault, Rubrik are named on exagrid.com) and which ones OVEEQ supports.
 * TODO(client): confirm that OVEEQ offers all four families, the NCA wording and the vendor-independence claim.
 * TODO(client): supply the images listed in docs/vendor-assets-checklist.md and confirm the licence. Until then placeholder panels are shown.
 * TODO(client): re-checked against exagrid.com on 2026-12-08: Tiered Backup Storage, Landing Zone, Retention Time-Lock for Ransomware Recovery, tiered air gap and the backup applications listed on the site (Veeam, Commvault, Rubrik, Cohesity and others). 'Auto Detect & Guard' was not on the page and was removed. Appliance models are not named on the site and none are listed.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const exagrid: Vendor = {
  slug: "exagrid",
  category: "infrastructure",
  order: 5,
  name: "ExaGrid",
  logo: {
    src: "/assets/logos/partners/exagrid.png",
    darkSrc: "/assets/logos/partners/exagrid-on-dark.png",
    alt: "ExaGrid",
    treatment: "original",
  },
  theme: {
    accent: "#3aaf4a",
    accentLight: "#6ed477",
    deep: "#002504",
    glow: "#3fb34e",
    tint: "#eefbee",
    ink: "#058125",
    inkOnDark: "#3aaf4a",
    btnFrom: "#3aaf4a",
    btnTo: "#61cb6b",
    onAccent: "#04060f",
  },
  hero: {
    eyebrow: "Infrastructure & Hardware",
    headline: {
      highlight: "ExaGrid",
      after: "Tiered backup storage",
    },
    paragraph: "ExaGrid tiered backup storage keeps recent backups fast to restore and older copies protected, with a recovery layer built for ransomware.",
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
    eyebrow: "ExaGrid in Saudi Arabia",
    headline: "ExaGrid, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support ExaGrid backup storage for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who specify, deploy and support ExaGrid.",
      },
      {
        icon: "data-analytics",
        title: "Sized to your backups",
        text: "Designed around your data, retention and growth.",
      },
      {
        icon: "managed-it",
        title: "One accountable team",
        text: "The same team designs, deploys and supports it.",
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "ExaGrid is recommended only where it fits your design.",
      },
    ],
    image: {
      src: "/vendors/exagrid/intro.webp",
      alt: "Illustration of a backup storage appliance with a protected recovery layer",
    },
    pills: [],
  },
  productFamilies: [
    {
      slug: "tiered-backup-storage",
      title: "Tiered backup storage",
      text: "Recent backups stay on a fast landing zone for quick restores, while older copies move to a protected repository tier.",
      icon: "servers-storage",
      tags: ["Landing zone", "Repository tier", "Fast restores"],
      image: {
        src: "/vendors/exagrid/families/tiered-backup-storage.webp",
        alt: "Backup storage appliances in a data centre rack",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "ransomware-recovery",
      title: "Ransomware recovery",
      text: "A repository kept off the network, with delayed deletes, so backup data can be recovered after an attack.",
      icon: "security-appliances",
      tags: ["Retention Time-Lock", "Delayed deletes", "Tiered air gap"],
      image: {
        src: "/vendors/exagrid/families/ransomware-recovery.webp",
        alt: "Padlock over a backup storage appliance",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "backup-software-integration",
      title: "Backup software integration",
      text: "Works alongside the backup software you already run, so you can keep your processes and change the storage underneath.",
      icon: "system-integration",
      tags: ["Veeam", "Commvault", "Rubrik", "Cohesity"],
      image: {
        src: "/vendors/exagrid/families/backup-software-integration.webp",
        alt: "Backup software connecting to a storage appliance",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "scale-out-growth",
      title: "Scale-out growth",
      text: "Add appliances as data grows, with capacity and performance growing together rather than a forklift upgrade.",
      icon: "data-analytics",
      tags: ["Scale-out design", "Mixed appliance sizes", "Single system view"],
      image: {
        src: "/vendors/exagrid/families/scale-out-growth.webp",
        alt: "Several storage appliances stacked in one scale-out system",
        width: 800,
        height: 600,
      },
    },
  ],
  featuredPlatforms: {
    eyebrow: "Featured ExaGrid platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the ExaGrid platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Backup storage",
        name: "Tiered Backup Storage",
        text: ["Landing zone and repository tier in one scale-out system"],
        image: {
          art: "backup",
        },
        topic: "ExaGrid Tiered Backup Storage",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Ransomware recovery",
        name: "Retention Time-Lock",
        text: ["Delayed deletes and a non-network-facing repository tier"],
        image: {
          art: "timelock",
        },
        topic: "ExaGrid Retention Time-Lock",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Integration",
        name: "Backup application support",
        text: ["Works with Veeam, Commvault, Rubrik and many other backup applications"],
        image: {
          art: "integration",
        },
        topic: "ExaGrid backup application support",
        cta: "Talk to us",
        verified: true,
      },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "ExaGrid technology is only part of the answer. How it is chosen, deployed and supported matters just as much.",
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
    highlight: "ExaGrid.",
    paragraph: "Every infrastructure project follows the same disciplined path, whichever brand fits best.",
    steps: [
      {
        number: 1,
        illustration: "assess",
        title: "Assess",
        text: "We review your data, backup windows, retention rules and recovery targets before recommending anything.",
      },
      {
        number: 2,
        illustration: "specify",
        title: "Specify",
        text: "We size the backup storage design, compare options across brands, and document it.",
      },
      {
        number: 3,
        illustration: "deploy",
        title: "Deploy",
        text: "Installation, configuration and backup job changes with minimal disruption, tested and fully documented.",
      },
      {
        number: 4,
        illustration: "support",
        title: "Support",
        text: "Monitoring, software and lifecycle management, and a local team that answers when you call.",
      },
    ],
    note: "Whatever is specified, ExaGrid is documented, tested and handed over with the same process we apply to every platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about ExaGrid.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for ExaGrid projects?",
        answer: "We size the backup storage design to your backup data, install and configure it, and change backup jobs where needed with minimal disruption. We document it and support it afterwards.",
      },
      {
        question: "Do we have to change our backup software?",
        answer: "No. ExaGrid works alongside backup applications such as Veeam, Commvault, Rubrik and Cohesity, so you can keep your processes and change the storage underneath. We confirm your exact software during the assessment.",
      },
      {
        question: "How does ExaGrid help after a ransomware attack?",
        answer: "It keeps a repository off the network with delayed deletes, so backup data can be recovered after an attack. Retention Time-Lock is the feature behind this, and we build it into your backup plan.",
      },
      {
        question: "What do you look at before recommending ExaGrid?",
        answer: "We review your data, backup windows, retention rules and recovery targets before recommending anything. We then compare options across brands, so ExaGrid is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers monitoring, software and lifecycle management, and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: {
    tag: "Considering ExaGrid?",
    title: "Talk to our ExaGrid specialists in Saudi Arabia.",
  },
  seo: {
    title: "ExaGrid | Infrastructure & Hardware | OVEEQ Saudi Arabia",
    description: "Tiered backup storage and ransomware recovery from ExaGrid, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
