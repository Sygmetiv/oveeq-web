import type { Vendor } from "../../lib/content/types";

/**
 * Veritas (Software & Platforms). All copy is original OVEEQ wording; product names come from the vendor's official site.
 * TODO(client): confirm the wording about OVEEQ's Veritas activity (intro paragraph) and the "Local market knowledge" card. No partner level, award or certification is claimed anywhere.
 * TODO(client): approve each FAQ answer. faq.verified stays false, so no FAQ structured data is published until you approve them.
 * TODO(client): check every featured platform and product name against the vendor's official site before launch (names below were checked on 2026-12-07; items marked verified: false still need your confirmation).
 * TODO(client): confirm the logo file, brand usage guidelines and licences for any images; platform images are not supplied yet, so shared illustrations are used (see docs/vendor-assets-checklist.md).
 * TODO(client): NEEDS DECISION. veritas.com now redirects to cohesity.com. Per Cohesity's and Arctera's own announcements (both 2024-12-10), NetBackup and Alta went to Cohesity, and Backup Exec and InfoScale went to Arctera. Cohesity's pages returned 403 to research, and Arctera's Backup Exec page returned 404, so product branding is unverified.
 * TODO(client): Enterprise Vault is described in Veritas documentation as renamed Arctera Enterprise Vault from version 15.2; it is not on this page. Confirm if it should be.
 * TODO(client): decide whether this page keeps the Veritas name and logo, or becomes Cohesity and Arctera pages. Check logo usage guidelines first.
 * TODO(client): veritas.com redirects to cohesity.com on 2026-12-08, and the Cohesity home page says nothing about NetBackup, Backup Exec or InfoScale. The ownership wording on this page (NetBackup with Cohesity; Backup Exec and InfoScale with Arctera) comes from earlier research and could not be re-verified from the official sites: confirm it, and the support route for each product, with the client before launch.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const veritas: Vendor = {
  slug: "veritas",
  category: "software",
  order: 9,
  name: "Veritas",
  area: "backup",
  logo: {
    src: "/assets/logos/partners/veritas.svg",
    alt: "Veritas",
    treatment: "original"
  },
  theme: {
    accent: "#b1181e",
    accentLight: "#e0645f",
    deep: "#2a0709",
    glow: "#d9363c",
    onAccent: "#ffffff",
    btnFrom: "#b1181e",
    btnTo: "#cd4645"
  },
  hero: {
    eyebrow: "Software & Platforms",
    headline: {
      highlight: "Veritas",
      after: "data protection, now under new brands"
    },
    paragraph: "The Veritas name is now a legacy brand. NetBackup is part of Cohesity, while Backup Exec and InfoScale are part of Arctera. We help you plan around that change.",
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
    eyebrow: "Veritas in Saudi Arabia",
    headline: "Veritas, planned and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We review Veritas-era backup environments, explain who owns each product today and plan upgrades or moves carefully, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who plan, deploy and support Veritas."
      },
      {
        icon: "data-shield",
        title: "Clear on who owns what",
        text: "We explain which company now stands behind each product you run."
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Veritas is recommended only where it fits your design."
      }
    ],
    image: {
      src: "/vendors/veritas/overview.jpg",
      alt: "Veritas on a laptop in an office with the Riyadh skyline and a Saudi flag",
      width: 1600,
      height: 853
    },
    pills: []
  },
  productFamilies: [
    {
      slug: "netbackup",
      title: "NetBackup",
      text: "Enterprise backup and recovery, now part of Cohesity, reviewed against your current environment.",
      icon: "disaster-recovery",
      tags: [
        "Environment review",
        "Upgrade planning",
        "Support access"
      ],
      image: {
        art: "backup-vault"
      }
    },
    {
      slug: "backup-exec",
      title: "Backup Exec",
      text: "Backup and recovery for smaller environments, now part of Arctera.",
      icon: "servers-storage",
      tags: [
        "Backup job review",
        "Upgrade planning",
        "Restore testing"
      ],
      image: {
        art: "nas"
      }
    },
    {
      slug: "infoscale",
      title: "InfoScale",
      text: "Availability and resilience software, now part of Arctera, reviewed for where it still fits.",
      icon: "data-shield",
      tags: [
        "Cluster review",
        "Availability planning",
        "Lifecycle options"
      ],
      image: {
        art: "loadbalancer"
      }
    },
    {
      slug: "health-checks-and-upgrades",
      title: "Health checks and upgrades",
      text: "Reviews, upgrades and support for your backup estate, with change planned and documented.",
      icon: "managed-it",
      tags: [
        "Estate health check",
        "Upgrade path",
        "Documented changes"
      ],
      image: {
        art: "monitoring"
      }
    }
  ],
  featuredPlatforms: {
    eyebrow: "Featured Veritas platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Enterprise backup",
        name: "NetBackup",
        text: [
          "Environment and licence review",
          "Upgrade planning",
          "Support access confirmed"
        ],
        image: {
          art: "backup"
        },
        topic: "NetBackup",
        verified: false
      },
      {
        kind: "Backup for smaller sites",
        name: "Backup Exec",
        text: [
          "Backup jobs reviewed",
          "Upgrade and restore testing",
          "Licence position confirmed"
        ],
        image: {
          art: "timelock"
        },
        topic: "Backup Exec",
        verified: false
      },
      {
        kind: "Availability software",
        name: "InfoScale",
        text: [
          "Cluster and storage review",
          "Availability planning",
          "Lifecycle options laid out"
        ],
        image: {
          art: "rack"
        },
        topic: "InfoScale",
        verified: false
      }
    ]
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Veritas is only part of the answer. How it is licensed, moved and supported matters just as much.",
    cards: [
      {
        icon: "cyber-consulting",
        featured: true,
        title: "Local market knowledge",
        text: "We work with Saudi organisations every day and plan around how they operate."
      },
      {
        icon: "managed-it",
        title: "Change explained in plain language",
        text: "We explain what the ownership change means for support, licensing and upgrades."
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
    highlight: "with Veritas.",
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
        text: "Ongoing administration, updates and user support so Veritas keeps delivering value."
      }
    ],
    note: "Whichever of these products you run, they are reviewed, licensed, upgraded and supported through the same four steps."
  },
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Veritas.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does a Veritas review involve?",
        answer: "We look at what you own, how it is used and what you plan next, then explain the options in plain language. A review does not commit you to anything."
      },
      {
        question: "Can you help us move to or from Veritas?",
        answer: "Yes. We plan the move, test it with a small group first and document the steps before cut-over. Where another platform fits better, we say so."
      },
      {
        question: "Who supports NetBackup and Backup Exec now?",
        answer: "The Veritas data protection business was split: NetBackup moved to Cohesity and Backup Exec to Arctera. We help you confirm where your support and licences sit."
      },
      {
        question: "Should we stay or move to another backup platform?",
        answer: "It depends on your recovery targets and current estate. We review both options openly and plan any move in stages."
      },
      {
        question: "Who supports it after it goes live?",
        answer: "The same Riyadh team that designed and deployed Veritas stays on to support it, so you deal with one accountable team."
      }
    ],
    verified: false
  },
  cta: {
    tag: "Considering Veritas?",
    title: "Talk to our team about Veritas in Saudi Arabia."
  },
  seo: {
    title: "Veritas | Software & Platforms | OVEEQ Saudi Arabia",
    description: "The Veritas name is now a legacy brand. NetBackup is part of Cohesity, while Backup Exec and InfoScale are part of Arctera. We help you plan around that change."
  }
};
