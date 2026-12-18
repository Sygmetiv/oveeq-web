import type { Vendor } from "../../lib/content/types";

/**
 * Acronis (Software & Platforms). All copy is original OVEEQ wording; product names come from the vendor's official site.
 * TODO(client): confirm the wording about OVEEQ's Acronis activity (intro paragraph) and the "Local market knowledge" card. No partner level, award or certification is claimed anywhere.
 * TODO(client): approve each FAQ answer. faq.verified stays false, so no FAQ structured data is published until you approve them.
 * TODO(client): check every featured platform and product name against the vendor's official site before launch (names below were checked on 2026-12-07; items marked verified: false still need your confirmation).
 * TODO(client): confirm the logo file, brand usage guidelines and licences for any images; platform images are not supplied yet, so shared illustrations are used (see docs/vendor-assets-checklist.md).
 * TODO(client): edition names (Standard, Advanced, Backup Advanced) come from acronis.com; confirm before naming them on the page.
 * TODO(client): no ownership statement was found on the pages read; none is used.
 * TODO(client): re-checked against acronis.com on 2026-12-08: Acronis Cyber Protect (Standard, Advanced and Backup Advanced editions), Cyber Protect Cloud (service providers), Cyber Protect Connect, Cyber Infrastructure and Cyber Disaster Recovery. Email security and data loss prevention were not named on the pages read, so they are not claimed.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const acronis: Vendor = {
  slug: "acronis",
  category: "software",
  order: 6,
  name: "Acronis",
  area: "backup",
  logo: {
    src: "/assets/logos/partners/acronis.png",
    alt: "Acronis",
    treatment: "original"
  },
  theme: {
    accent: "#1e5fe0",
    accentLight: "#5b8fee",
    deep: "#07173a",
    glow: "#3d78ea",
    onAccent: "#ffffff",
    btnFrom: "#1e5fe0",
    btnTo: "#306de4"
  },
  hero: {
    eyebrow: "Software & Platforms",
    headline: {
      highlight: "Acronis",
      after: "backup and cyber protection"
    },
    paragraph: "Acronis Cyber Protect brings backup, disaster recovery and anti-malware together under one console. We help you decide where that single-platform approach fits.",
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
    eyebrow: "Acronis in Saudi Arabia",
    headline: "Acronis, planned and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We deploy Acronis where backup and protection from one platform simplify how you look after endpoints and servers, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who plan, deploy and support Acronis."
      },
      {
        icon: "disaster-recovery",
        title: "One console to manage",
        text: "Backup and protection status in one place, so fewer tools to watch."
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Acronis is recommended only where it fits your design."
      }
    ],
    image: {
      src: "/vendors/acronis/overview.jpg",
      alt: "Acronis on a laptop in an office with the Riyadh skyline and a Saudi flag",
      width: 1600,
      height: 853
    },
    pills: []
  },
  productFamilies: [
    {
      slug: "backup-and-recovery",
      title: "Backup and recovery",
      text: "Backup for workstations, servers, virtual machines and Microsoft 365, with recovery planned in advance.",
      icon: "disaster-recovery",
      tags: [
        "Workstations and servers",
        "Virtual machines",
        "Microsoft 365 data"
      ],
      image: {
        art: "backup"
      }
    },
    {
      slug: "anti-malware-and-ransomware-protection",
      title: "Anti-malware and ransomware protection",
      text: "Protection against malware and ransomware, delivered by the same agent as backup.",
      icon: "endpoint",
      tags: [
        "One agent",
        "Policy setup",
        "Alert handling"
      ],
      image: {
        art: "endpoint"
      }
    },
    {
      slug: "disaster-recovery",
      title: "Disaster recovery",
      text: "Failover to cloud or a secondary site, with runbooks agreed and tested ahead of time.",
      icon: "cloud-migration",
      tags: [
        "Recovery runbooks",
        "Failover testing",
        "Secondary site options"
      ],
      image: {
        art: "cloud"
      }
    },
    {
      slug: "central-management",
      title: "Central management",
      text: "One console for protection status, policies and reporting across your devices.",
      icon: "managed-it",
      tags: ["Policies in one place", "Cyber Protect Connect", "Role-based access"],
      image: {
        art: "monitoring"
      }
    }
  ],
  featuredPlatforms: {
    eyebrow: "Featured Acronis platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Cyber protection",
        name: "Acronis Cyber Protect",
        text: [
          "Backup and protection in one platform",
          "Rolled out to endpoints and servers",
          "Policies set with you"
        ],
        image: {
          art: "backup-vault"
        },
        topic: "Acronis Cyber Protect",
        verified: false
      },
      {
        kind: "Service delivery",
        name: "Acronis Cyber Protect Cloud",
        text: [
          "Cloud-managed protection",
          "Reporting in one console",
          "Access and roles reviewed"
        ],
        image: {
          art: "cloudservices"
        },
        topic: "Acronis Cyber Protect Cloud",
        verified: false
      },
      {
        kind: "Storage platform",
        name: "Acronis Cyber Infrastructure",
        text: [
          "Storage for backup data",
          "Sized around what you protect",
          "Capacity reviewed as you grow"
        ],
        image: {
          art: "nas"
        },
        topic: "Acronis Cyber Infrastructure",
        verified: false
      }
    ]
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Acronis is only part of the answer. How it is licensed, moved and supported matters just as much.",
    cards: [
      {
        icon: "cyber-consulting",
        featured: true,
        title: "Local market knowledge",
        text: "We work with Saudi organisations every day and plan around how they operate."
      },
      {
        icon: "managed-it",
        title: "Protection in plain language",
        text: "We explain what is backed up, what is protected and how recovery works, with no jargon."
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
    highlight: "with Acronis.",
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
        text: "Ongoing administration, updates and user support so Acronis keeps delivering value."
      }
    ],
    note: "Whichever Acronis products you use, they are reviewed, licensed, deployed and supported through the same four steps."
  },
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Acronis.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does a Acronis review involve?",
        answer: "We look at what you own, how it is used and what you plan next, then explain the options in plain language. A review does not commit you to anything."
      },
      {
        question: "Can you help us move to or from Acronis?",
        answer: "Yes. We plan the move, test it with a small group first and document the steps before cut-over. Where another platform fits better, we say so."
      },
      {
        question: "How is Acronis licensed?",
        answer: "Cyber Protect is licensed per workload, in different editions. We review what you protect and recommend the edition that fits."
      },
      {
        question: "Does one agent really cover backup and protection?",
        answer: "Acronis Cyber Protect combines both in a single agent and console. We check whether that fits your environment before recommending it."
      },
      {
        question: "Who supports it after it goes live?",
        answer: "The same Riyadh team that designed and deployed Acronis stays on to support it, so you deal with one accountable team."
      }
    ],
    verified: false
  },
  cta: {
    tag: "Considering Acronis?",
    title: "Talk to our team about Acronis in Saudi Arabia."
  },
  seo: {
    title: "Acronis | Software & Platforms | OVEEQ Saudi Arabia",
    description: "Acronis Cyber Protect brings backup, disaster recovery and anti-malware together under one console. We help you decide where that single-platform approach fits."
  }
};
