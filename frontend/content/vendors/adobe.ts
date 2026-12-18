import type { Vendor } from "../../lib/content/types";

/**
 * Adobe (Software & Platforms). All copy is original OVEEQ wording; product names come from the vendor's official site.
 * TODO(client): confirm the wording about OVEEQ's Adobe activity (intro paragraph) and the "Local market knowledge" card. No partner level, award or certification is claimed anywhere.
 * TODO(client): approve each FAQ answer. faq.verified stays false, so no FAQ structured data is published until you approve them.
 * TODO(client): check every featured platform and product name against the vendor's official site before launch (names below were checked on 2026-12-07; items marked verified: false still need your confirmation).
 * TODO(client): confirm the logo file, brand usage guidelines and licences for any images; platform images are not supplied yet, so shared illustrations are used (see docs/vendor-assets-checklist.md).
 * TODO(client): plan names change often; Creative Cloud Pro, Acrobat Pro and Acrobat Sign were current on adobe.com on 2026-12-07. Confirm before launch.
 * TODO(client): an upcoming lower-cost Creative Cloud plan for small teams was announced; no plan details or prices are used.
 * TODO(client): re-checked against adobe.com on 2026-12-08: current names confirmed (Creative Cloud, Acrobat, Acrobat Sign, Adobe Express, Firefly and Frame.io). No change was needed to the product names on this page.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const adobe: Vendor = {
  slug: "adobe",
  category: "software",
  order: 5,
  name: "Adobe",
  area: "creative",
  logo: {
    src: "/assets/logos/partners/adobe.svg",
    alt: "Adobe",
    treatment: "original"
  },
  theme: {
    accent: "#eb1000",
    accentLight: "#ff6b5e",
    deep: "#2b0300",
    glow: "#ff4033",
    onAccent: "#ffffff",
    btnFrom: "#dd0f00",
    btnTo: "#e42113"
  },
  hero: {
    eyebrow: "Software & Platforms",
    headline: {
      highlight: "Adobe",
      after: "creative and document workflows"
    },
    paragraph: "Adobe Creative Cloud and Acrobat support design, marketing and document work across a business. We help you choose plans, assign users and keep administration simple.",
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
    eyebrow: "Adobe in Saudi Arabia",
    headline: "Adobe, planned and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We help teams choose Adobe plans, assign users in the Admin Console and keep renewals under control, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who plan, deploy and support Adobe."
      },
      {
        icon: "workstations",
        title: "The right plan per user",
        text: "Creative and document users often need different plans; we match them one by one."
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Adobe is recommended only where it fits your design."
      }
    ],
    image: {
      src: "/vendors/adobe/overview.jpg",
      alt: "Adobe on a laptop in an office with the Riyadh skyline and a Saudi flag",
      width: 1600,
      height: 853
    },
    pills: []
  },
  productFamilies: [
    {
      slug: "creative-cloud",
      title: "Creative Cloud",
      text: "Photoshop, Illustrator, InDesign and more for design and marketing teams, with plans matched to each role.",
      icon: "workstations",
      tags: [
        "Plans matched to roles",
        "Team deployment",
        "Updates managed centrally"
      ],
      image: {
        art: "creative-tools"
      }
    },
    {
      slug: "acrobat",
      title: "Acrobat",
      text: "PDF creation, editing and collaboration for every department.",
      icon: "collaboration",
      tags: [
        "PDF creation and editing",
        "Shared review",
        "Department rollout"
      ],
      image: {
        art: "document"
      }
    },
    {
      slug: "adobe-acrobat-sign",
      title: "Adobe Acrobat Sign",
      text: "Electronic signing for faster, trackable approval workflows.",
      icon: "system-integration",
      tags: [
        "Signing workflows",
        "Templates and reminders",
        "Integration with your tools"
      ],
      image: {
        art: "esign"
      }
    },
    {
      slug: "licensing-and-admin-console",
      title: "Licensing and Admin Console",
      text: "Plans, users and renewals managed in one place with the Adobe Admin Console.",
      icon: "managed-it",
      tags: [
        "User assignment",
        "Plan review",
        "Renewal planning"
      ],
      image: {
        art: "licence-key"
      }
    }
  ],
  featuredPlatforms: {
    eyebrow: "Featured Adobe platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Creative suite",
        name: "Creative Cloud Pro",
        text: [
          "Plans matched to each role",
          "Deployed to your teams",
          "Reviewed at each renewal"
        ],
        image: {
          art: "cloud"
        },
        topic: "Creative Cloud Pro",
        verified: false
      },
      {
        kind: "Documents",
        name: "Adobe Acrobat Pro",
        text: [
          "PDF creation, editing and review",
          "Rolled out by department",
          "Administered centrally"
        ],
        image: {
          art: "collab"
        },
        topic: "Adobe Acrobat Pro",
        verified: false
      },
      {
        kind: "E-signatures",
        name: "Adobe Acrobat Sign",
        text: [
          "Signing workflows designed with you",
          "Templates for common documents",
          "Connected to the tools you use"
        ],
        image: {
          art: "integration"
        },
        topic: "Adobe Acrobat Sign",
        verified: false
      }
    ]
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Adobe is only part of the answer. How it is licensed, moved and supported matters just as much.",
    cards: [
      {
        icon: "cyber-consulting",
        featured: true,
        title: "Local market knowledge",
        text: "We work with Saudi organisations every day and plan around how they operate."
      },
      {
        icon: "managed-it",
        title: "Plans in plain language",
        text: "We explain team and enterprise plans clearly, and recommend only what each user needs."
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
    highlight: "with Adobe.",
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
        text: "Ongoing administration, updates and user support so Adobe keeps delivering value."
      }
    ],
    note: "Whichever Adobe plans you use, they are reviewed, licensed, deployed and supported through the same four steps."
  },
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Adobe.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does a Adobe review involve?",
        answer: "We look at what you own, how it is used and what you plan next, then explain the options in plain language. A review does not commit you to anything."
      },
      {
        question: "Can you help us move to or from Adobe?",
        answer: "Yes. We plan the move, test it with a small group first and document the steps before cut-over. Where another platform fits better, we say so."
      },
      {
        question: "Who manages Adobe users and licences?",
        answer: "Plans and users are managed in the Adobe Admin Console. We set it up with you and can look after assignments and renewals."
      },
      {
        question: "Can we mix creative and document plans?",
        answer: "Yes. Many teams do. We review how each group works and match each user to the plan that fits."
      },
      {
        question: "Who supports it after it goes live?",
        answer: "The same Riyadh team that designed and deployed Adobe stays on to support it, so you deal with one accountable team."
      }
    ],
    verified: false
  },
  cta: {
    tag: "Considering Adobe?",
    title: "Talk to our team about Adobe in Saudi Arabia."
  },
  seo: {
    title: "Adobe | Software & Platforms | OVEEQ Saudi Arabia",
    description: "Adobe Creative Cloud and Acrobat support design, marketing and document work across a business. We help you choose plans, assign users and keep administration simple."
  }
};
