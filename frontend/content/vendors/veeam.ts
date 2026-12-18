import type { Vendor } from "../../lib/content/types";

/**
 * Veeam (Software & Platforms). All copy is original OVEEQ wording; product names come from the vendor's official site.
 * TODO(client): confirm the wording about OVEEQ's Veeam activity (intro paragraph) and the "Local market knowledge" card. No partner level, award or certification is claimed anywhere.
 * TODO(client): approve each FAQ answer. faq.verified stays false, so no FAQ structured data is published until you approve them.
 * TODO(client): check every featured platform and product name against the vendor's official site before launch (names below were checked on 2026-12-07; items marked verified: false still need your confirmation).
 * TODO(client): confirm the logo file, brand usage guidelines and licences for any images; platform images are not supplied yet, so shared illustrations are used (see docs/vendor-assets-checklist.md).
 * TODO(client): "Veeam Backup & Replication" was not named on veeam.com during research (no retirement notice seen), so it is not used. Confirm whether to name it.
 * TODO(client): Veeam Data Cloud plan names conflict across Veeam pages, so no tiers are quoted. Backup for AWS, Azure and Google Cloud product names were not confirmed and are left out.
 * TODO(client): Veeam now describes itself as a data and AI trust company after its 2025 acquisition; confirm whether OVEEQ wants to reflect this.
 * TODO(client): re-checked against veeam.com on 2026-12-08: Veeam Data Platform (Foundation, Advanced, Premium), Backup & Replication, Veeam ONE, Recovery Orchestrator, Veeam Data Cloud Vault, Veeam Software Appliance and Veeam Cyber Secure. Backup for Microsoft 365 and Kasten were not on the page read and are kept from the earlier check.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const veeam: Vendor = {
  slug: "veeam",
  category: "software",
  order: 3,
  name: "Veeam",
  area: "backup",
  logo: {
    src: "/assets/logos/partners/veeam.svg",
    alt: "Veeam",
    treatment: "original"
  },
  theme: {
    accent: "#00b336",
    accentLight: "#4fd47a",
    deep: "#002b10",
    glow: "#19c44c",
    onAccent: "#ffffff",
    btnFrom: "#008427",
    btnTo: "#04882b"
  },
  hero: {
    eyebrow: "Software & Platforms",
    headline: {
      highlight: "Veeam",
      after: "backup and recovery"
    },
    paragraph: "Veeam provides backup, recovery and data resilience for virtual, physical, cloud and Microsoft 365 workloads. We design it around how quickly you need to be back.",
    stats: [
      {
        value: "4",
        label: "Platform areas"
      },
      {
        value: "4",
        label: "Roadmap steps"
      },
      {
        value: "100%",
        label: "Vendor independent"
      }
    ]
  },
  intro: {
    eyebrow: "Veeam in Saudi Arabia",
    headline: "Veeam, planned and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We design Veeam backup around your recovery targets, test restores and support the platform after go-live, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who plan, deploy and support Veeam."
      },
      {
        icon: "disaster-recovery",
        title: "Recovery targets first",
        text: "We start from how much data and time you can afford to lose, then choose the design."
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Veeam is recommended only where it fits your design."
      }
    ],
    image: {
      src: "/vendors/veeam/overview.jpg",
      alt: "Veeam on a laptop in an office with the Riyadh skyline and a Saudi flag",
      width: 1600,
      height: 853
    },
    pills: []
  },
  productFamilies: [
    {
      slug: "veeam-data-platform",
      title: "Veeam Data Platform",
      text: "Backup and recovery for virtual, physical and cloud servers, built around the recovery targets you set.",
      icon: "disaster-recovery",
      tags: ["Foundation, Advanced and Premium editions", "Virtual, physical and cloud", "Tested restores"],
      image: {
        art: "backup"
      }
    },
    {
      slug: "microsoft-365-backup",
      title: "Microsoft 365 backup",
      text: "Veeam Backup for Microsoft 365 protects Exchange, SharePoint, OneDrive and Teams data.",
      icon: "collaboration",
      tags: [
        "Exchange and SharePoint",
        "OneDrive and Teams",
        "Retention planning"
      ],
      image: {
        art: "collab"
      }
    },
    {
      slug: "ransomware-resilience",
      title: "Ransomware resilience",
      text: "Immutable copies and regular restore tests, so recovery is a rehearsed process and not a first attempt.",
      icon: "security-appliances",
      tags: ["Immutable copies", "Veeam Data Cloud Vault", "Restore testing"],
      image: {
        art: "backup-vault"
      }
    },
    {
      slug: "cloud-workloads",
      title: "Cloud workloads",
      text: "Protection for workloads running in public cloud, through Veeam Data Cloud and related products.",
      icon: "cloud-services",
      tags: [
        "Cloud workload protection",
        "Managed service options",
        "Retention and access review"
      ],
      image: {
        art: "cloud"
      }
    }
  ],
  featuredPlatforms: {
    eyebrow: "Featured Veeam platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Backup platform",
        name: "Veeam Data Platform",
        text: [
          "Recovery targets agreed up front",
          "Virtual, physical and cloud workloads",
          "Restores tested and documented"
        ],
        image: {
          art: "nas"
        },
        topic: "Veeam Data Platform",
        verified: false
      },
      {
        kind: "Microsoft 365",
        name: "Veeam Backup for Microsoft 365",
        text: [
          "Exchange, SharePoint, OneDrive and Teams",
          "Retention planned with you",
          "Restore steps documented"
        ],
        image: {
          art: "cloud-suite"
        },
        topic: "Veeam Backup for Microsoft 365",
        verified: false
      },
      {
        kind: "Backup as a service",
        name: "Veeam Data Cloud",
        text: [
          "Managed backup options",
          "Cloud and SaaS workloads",
          "Access and retention reviewed"
        ],
        image: {
          art: "cloudservices"
        },
        topic: "Veeam Data Cloud",
        verified: false
      }
    ]
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Veeam is only part of the answer. How it is licensed, moved and supported matters just as much.",
    cards: [
      {
        icon: "cyber-consulting",
        featured: true,
        title: "Local market knowledge",
        text: "We work with Saudi organisations every day and plan around how they operate."
      },
      {
        icon: "managed-it",
        title: "Backup explained in plain language",
        text: "We explain what is protected, for how long and how it comes back, with no jargon."
      },
      {
        icon: "it-deployment",
        title: "Migrations planned with you",
        text: "Testing, documentation and a clear cut-over plan before anything changes for your users."
      },
      {
        icon: "cloud-services",
        title: "Support after go-live",
        text: "One Riyadh team that stays with the platform once the project is finished."
      }
    ]
  },
  process: {
    eyebrow: "Roadmap",
    headline: "From review to support",
    highlight: "with Veeam.",
    paragraph: "Every software project follows the same four steps, whichever brand fits best.",
    steps: [
      {
        number: 1,
        illustration: "assess",
        title: "Review",
        text: "We review what you already own and use, and where licensing or the platform no longer fits."
      },
      {
        number: 2,
        illustration: "specify",
        title: "License",
        text: "We recommend the right editions and subscriptions, and look after procurement and renewals."
      },
      {
        number: 3,
        illustration: "deploy",
        title: "Migrate",
        text: "Deployment or migration with testing, documentation and a clear plan for cut-over."
      },
      {
        number: 4,
        illustration: "support",
        title: "Support",
        text: "Ongoing administration, updates and user support so Veeam keeps delivering value."
      }
    ],
    note: "Whatever Veeam products you use, they are reviewed, licensed, deployed and supported with the same four steps."
  },
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Veeam.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does a Veeam review involve?",
        answer: "We look at what you own, how it is used and what you plan next, then explain the options in plain language. A review does not commit you to anything."
      },
      {
        question: "Can you help us move to or from Veeam?",
        answer: "Yes. We plan the move, test it with a small group first and document the steps before cut-over. Where another platform fits better, we say so."
      },
      {
        question: "How do you check that backups will restore?",
        answer: "We agree recovery targets with you, run test restores on a schedule and document the steps, so recovery is a known process."
      },
      {
        question: "Can Veeam protect Microsoft 365 data?",
        answer: "Veeam has a dedicated product for Microsoft 365 that covers Exchange, SharePoint, OneDrive and Teams. We review what you need to keep and for how long."
      },
      {
        question: "Who supports it after it goes live?",
        answer: "The same Riyadh team that designed and deployed Veeam stays on to support it, so you deal with one accountable team."
      }
    ],
    verified: false
  },
  cta: {
    tag: "Considering Veeam?",
    title: "Talk to our team about Veeam in Saudi Arabia."
  },
  seo: {
    title: "Veeam | Software & Platforms | OVEEQ Saudi Arabia",
    description: "Veeam provides backup, recovery and data resilience for virtual, physical, cloud and Microsoft 365 workloads. We design it around how quickly you need to be back."
  }
};
