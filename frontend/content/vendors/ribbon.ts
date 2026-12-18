import type { Vendor } from "../../lib/content/types";

/**
 * Ribbon (Software & Platforms). All copy is original OVEEQ wording; product names come from the vendor's official site.
 * TODO(client): confirm the wording about OVEEQ's Ribbon activity (intro paragraph) and the "Local market knowledge" card. No partner level, award or certification is claimed anywhere.
 * TODO(client): approve each FAQ answer. faq.verified stays false, so no FAQ structured data is published until you approve them.
 * TODO(client): check every featured platform and product name against the vendor's official site before launch (names below were checked on 2026-12-07; items marked verified: false still need your confirmation).
 * TODO(client): confirm the logo file, brand usage guidelines and licences for any images; platform images are not supplied yet, so shared illustrations are used (see docs/vendor-assets-checklist.md).
 * TODO(client): Ribbon's current site is ribboncommunications.com. Product names (SBC SWe, SBC SWe Edge, SBC 5400, SBC 7000) were seen in Ribbon documentation of unclear date; confirm current models before launch.
 * TODO(client): SBC 1000 and 2000 are older appliances with unconfirmed sale status and are not used. Ribbon Analytics could not be confirmed and is not used.
 * TODO(client): no Microsoft certification or programme status is claimed; add it only with documented proof.
 * TODO(client): re-checked against ribboncommunications.com on 2026-12-08: SBC 1000, SBC 2000, SBC SWe, SBC 5400, SBC 7000, Cloud Native SBC, Microsoft Teams Direct Routing and Analytics (RAMP). 'SBC SWe Edge' was not on the page and was replaced by Cloud Native SBC.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const ribbon: Vendor = {
  slug: "ribbon",
  category: "software",
  order: 8,
  name: "Ribbon",
  area: "communications",
  logo: {
    src: "/assets/logos/partners/ribbon.png",
    alt: "Ribbon Communications",
    treatment: "original"
  },
  theme: {
    accent: "#c2187a",
    accentLight: "#e063ad",
    deep: "#2a0620",
    glow: "#de3a98",
    onAccent: "#ffffff",
    btnFrom: "#c2187a",
    btnTo: "#ce368e"
  },
  hero: {
    eyebrow: "Software & Platforms",
    headline: {
      highlight: "Ribbon",
      after: "secure voice networking"
    },
    paragraph: "Ribbon Communications provides session border controllers and voice networking that connect and protect real-time communications, including calling for Microsoft Teams.",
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
    eyebrow: "Ribbon in Saudi Arabia",
    headline: "Ribbon, planned and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We design and deploy Ribbon session border controllers that connect your voice platforms and Microsoft Teams to carriers, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who plan, deploy and support Ribbon."
      },
      {
        icon: "communication",
        title: "Voice connectivity, designed",
        text: "We plan how your phone systems, Teams and carriers connect before anything is deployed."
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Ribbon is recommended only where it fits your design."
      }
    ],
    image: {
      src: "/vendors/ribbon/overview.jpg",
      alt: "Ribbon on a laptop in an office with the Riyadh skyline and a Saudi flag",
      width: 1600,
      height: 853
    },
    pills: []
  },
  productFamilies: [
    {
      slug: "session-border-controllers",
      title: "Session border controllers",
      text: "Secure interconnection between your voice platforms and carriers, in hardware or software form.",
      icon: "security-appliances",
      tags: [
        "Hardware and software options",
        "Carrier interconnect",
        "Security policies"
      ],
      image: {
        art: "sbc"
      }
    },
    {
      slug: "microsoft-teams-calling",
      title: "Microsoft Teams calling",
      text: "Direct Routing to bring telephone calling into Microsoft Teams, designed and tested with you.",
      icon: "collaboration",
      tags: [
        "Direct Routing design",
        "Number and routing plans",
        "Testing with a pilot group"
      ],
      image: {
        art: "collab"
      }
    },
    {
      slug: "voice-networking",
      title: "Voice networking",
      text: "Routing and interworking across older and IP voice systems during gradual change.",
      icon: "networking",
      tags: [
        "Legacy and IP interworking",
        "Routing plans",
        "Resilience options"
      ],
      image: {
        art: "fiberpath"
      }
    },
    {
      slug: "design-and-deployment",
      title: "Design and deployment",
      text: "Design, configuration and testing of voice connectivity, with documentation handed over.",
      icon: "it-deployment",
      tags: [
        "Design documents",
        "Configuration and testing",
        "Handover and support"
      ],
      image: {
        art: "cabling"
      }
    }
  ],
  featuredPlatforms: {
    eyebrow: "Featured Ribbon platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Session border controller",
        name: "Ribbon SBC SWe",
        text: [
          "Software SBC for virtual environments",
          "Sized around your call volumes",
          "Configured and tested with you"
        ],
        image: {
          art: "virtual-stack"
        },
        topic: "Ribbon SBC SWe",
        verified: false
      },
      {
        kind: "Cloud SBC",
        name: "Ribbon Cloud Native SBC",
        text: ["Session border controller that runs in a cloud environment", "Teams calling scenarios", "Deployed and supported locally"],
        image: {
          art: "cloudservices"
        },
        topic: "Ribbon Cloud Native SBC",
        verified: false
      },
      {
        kind: "Session border controller",
        name: "Ribbon SBC 5400",
        text: [
          "Appliance for larger call volumes",
          "Carrier interconnect design",
          "Resilience planned with you"
        ],
        image: {
          art: "rack"
        },
        topic: "Ribbon SBC 5400",
        verified: false
      }
    ]
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Ribbon is only part of the answer. How it is licensed, moved and supported matters just as much.",
    cards: [
      {
        icon: "cyber-consulting",
        featured: true,
        title: "Local market knowledge",
        text: "We work with Saudi organisations every day and plan around how they operate."
      },
      {
        icon: "managed-it",
        title: "Voice explained in plain language",
        text: "We explain how calls travel, where they are secured and what changes for your users."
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
    highlight: "with Ribbon.",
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
        text: "Ongoing administration, updates and user support so Ribbon keeps delivering value."
      }
    ],
    note: "Whichever Ribbon products you use, they are reviewed, licensed, deployed and supported through the same four steps."
  },
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Ribbon.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does a Ribbon review involve?",
        answer: "We look at what you own, how it is used and what you plan next, then explain the options in plain language. A review does not commit you to anything."
      },
      {
        question: "Can you help us move to or from Ribbon?",
        answer: "Yes. We plan the move, test it with a small group first and document the steps before cut-over. Where another platform fits better, we say so."
      },
      {
        question: "What does a session border controller do?",
        answer: "It sits between your phone systems and your carriers, connecting calls and applying security and routing rules. We design where it fits in your network."
      },
      {
        question: "Can Ribbon help us add calling to Microsoft Teams?",
        answer: "Ribbon documents Direct Routing for Teams. We plan the design, test it with a pilot group and document the steps before wider rollout."
      },
      {
        question: "Who supports it after it goes live?",
        answer: "The same Riyadh team that designed and deployed Ribbon stays on to support it, so you deal with one accountable team."
      }
    ],
    verified: false
  },
  cta: {
    tag: "Considering Ribbon?",
    title: "Talk to our team about Ribbon in Saudi Arabia."
  },
  seo: {
    title: "Ribbon | Software & Platforms | OVEEQ Saudi Arabia",
    description: "Ribbon Communications provides session border controllers and voice networking that connect and protect real-time communications, including calling for Microsoft Teams."
  }
};
