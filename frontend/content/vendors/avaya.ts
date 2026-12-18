import type { Vendor } from "../../lib/content/types";

/**
 * Avaya (Software & Platforms). All copy is original OVEEQ wording; product names come from the vendor's official site.
 * TODO(client): confirm the wording about OVEEQ's Avaya activity (intro paragraph) and the "Local market knowledge" card. No partner level, award or certification is claimed anywhere.
 * TODO(client): approve each FAQ answer. faq.verified stays false, so no FAQ structured data is published until you approve them.
 * TODO(client): check every featured platform and product name against the vendor's official site before launch (names below were checked on 2026-12-07; items marked verified: false still need your confirmation).
 * TODO(client): confirm the logo file, brand usage guidelines and licences for any images; platform images are not supplied yet, so shared illustrations are used (see docs/vendor-assets-checklist.md).
 * TODO(client): Avaya's portfolio has changed. avaya.com currently highlights Avaya Infinity, Avaya Nexus, Avaya Aura and Avaya IP Office; Avaya Experience Platform, Avaya IX and Communication Manager could not be confirmed, so they are not used.
 * TODO(client): Avaya Cloud Office is serviced by RingCentral according to Avaya's pages; it is not mentioned. Confirm how OVEEQ should describe it.
 * TODO(client): the Scopia name is outdated and is not used. Current ownership could not be confirmed; no ownership wording is used.
 * TODO(client): re-checked against avaya.com on 2026-12-08: current names confirmed (Avaya Infinity, Avaya Aura, Avaya Aura Private Cloud, Avaya IP Office and Avaya Nexus; the site shows no standalone contact-centre product other than Infinity and no session border controllers). No change was needed to the product names on this page.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const avaya: Vendor = {
  slug: "avaya",
  category: "software",
  order: 7,
  name: "Avaya",
  area: "communications",
  logo: {
    src: "/assets/logos/partners/avaya.png",
    alt: "Avaya",
    treatment: "original"
  },
  theme: {
    accent: "#c8102e",
    accentLight: "#f0604d",
    deep: "#2a0509",
    glow: "#e8394f",
    onAccent: "#ffffff",
    btnFrom: "#c8102e",
    btnTo: "#da343c"
  },
  hero: {
    eyebrow: "Software & Platforms",
    headline: {
      highlight: "Avaya",
      after: "communications and contact centres"
    },
    paragraph: "Avaya provides communications and customer experience platforms, including Avaya Infinity, Avaya Aura and IP Office. We help you review, extend and support what you run today.",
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
    eyebrow: "Avaya in Saudi Arabia",
    headline: "Avaya, planned and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We review the Avaya platforms you run today, plan changes carefully and support them once they are live, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who plan, deploy and support Avaya."
      },
      {
        icon: "communication",
        title: "Built on what you run",
        text: "We start from your current platform and plan changes around it."
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Avaya is recommended only where it fits your design."
      }
    ],
    image: {
      src: "/vendors/avaya/overview.jpg",
      alt: "Avaya on a laptop in an office with the Riyadh skyline and a Saudi flag",
      width: 1600,
      height: 853
    },
    pills: []
  },
  productFamilies: [
    {
      slug: "unified-communications",
      title: "Unified communications",
      text: "Telephony and collaboration on Avaya Aura and IP Office, reviewed and supported for your sites.",
      icon: "communication",
      tags: [
        "Telephony and voicemail",
        "Mobility",
        "Multi-site setup"
      ],
      image: {
        art: "voice-contact"
      }
    },
    {
      slug: "contact-centre",
      title: "Contact centre",
      text: "Routing, agent tools and reporting for teams that handle customer calls and messages.",
      icon: "collaboration",
      tags: [
        "Call and message routing",
        "Agent tools",
        "Reporting"
      ],
      image: {
        art: "collab"
      }
    },
    {
      slug: "integration",
      title: "Integration",
      text: "Connecting communications to your directories, CRM and other business systems.",
      icon: "system-integration",
      tags: [
        "Directory links",
        "CRM connections",
        "Existing system review"
      ],
      image: {
        art: "integration"
      }
    },
    {
      slug: "support-and-upgrades",
      title: "Support and upgrades",
      text: "Maintenance, upgrades and migration planning, so changes are scheduled and not forced.",
      icon: "managed-it",
      tags: [
        "Upgrade planning",
        "Maintenance",
        "Migration options"
      ],
      image: {
        art: "patching"
      }
    }
  ],
  featuredPlatforms: {
    eyebrow: "Featured Avaya platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Customer experience",
        name: "Avaya Infinity",
        text: [
          "Customer conversations in one platform",
          "Connected to your existing tools",
          "Rolled out in stages"
        ],
        image: {
          art: "web-app"
        },
        topic: "Avaya Infinity",
        verified: false
      },
      {
        kind: "Unified communications",
        name: "Avaya Aura",
        text: [
          "Telephony for larger sites",
          "Reviewed against what you run today",
          "Upgrades planned with testing"
        ],
        image: {
          art: "rack"
        },
        topic: "Avaya Aura",
        verified: false
      },
      {
        kind: "Business telephony",
        name: "Avaya IP Office",
        text: [
          "Communications for smaller sites",
          "Set up and supported locally",
          "Reviewed as you grow"
        ],
        image: {
          art: "switch"
        },
        topic: "Avaya IP Office",
        verified: false
      }
    ]
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Avaya is only part of the answer. How it is licensed, moved and supported matters just as much.",
    cards: [
      {
        icon: "cyber-consulting",
        featured: true,
        title: "Local market knowledge",
        text: "We work with Saudi organisations every day and plan around how they operate."
      },
      {
        icon: "managed-it",
        title: "Changes planned with you",
        text: "The communications market is changing; we explain your options and recommend only what fits."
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
    highlight: "with Avaya.",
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
        text: "Ongoing administration, updates and user support so Avaya keeps delivering value."
      }
    ],
    note: "Whichever Avaya platform you use, it goes through the same four steps: review, license, migrate and support."
  },
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Avaya.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does a Avaya review involve?",
        answer: "We look at what you own, how it is used and what you plan next, then explain the options in plain language. A review does not commit you to anything."
      },
      {
        question: "Can you help us move to or from Avaya?",
        answer: "Yes. We plan the move, test it with a small group first and document the steps before cut-over. Where another platform fits better, we say so."
      },
      {
        question: "Can you support our existing Avaya system?",
        answer: "Yes. We review what you run today, explain what can be kept, and plan any upgrade or move so that calls keep working."
      },
      {
        question: "Do you also look after the contact centre side?",
        answer: "Yes. We help with routing, agent tools, reporting and integration with your other business systems."
      },
      {
        question: "Who supports it after it goes live?",
        answer: "The same Riyadh team that designed and deployed Avaya stays on to support it, so you deal with one accountable team."
      }
    ],
    verified: false
  },
  cta: {
    tag: "Considering Avaya?",
    title: "Talk to our team about Avaya in Saudi Arabia."
  },
  seo: {
    title: "Avaya | Software & Platforms | OVEEQ Saudi Arabia",
    description: "Avaya provides communications and customer experience platforms, including Avaya Infinity, Avaya Aura and IP Office. We help you review, extend and support what you run today."
  }
};
