import type { Vendor } from "../../lib/content/types";

/**
 * Logitech (Software & Platforms). All copy is original OVEEQ wording; product names come from the vendor's official site.
 * TODO(client): confirm the wording about OVEEQ's Logitech activity (intro paragraph) and the "Local market knowledge" card. No partner level, award or certification is claimed anywhere.
 * TODO(client): approve each FAQ answer. faq.verified stays false, so no FAQ structured data is published until you approve them.
 * TODO(client): check every featured platform and product name against the vendor's official site before launch (names below were checked on 2026-12-07; items marked verified: false still need your confirmation).
 * TODO(client): confirm the logo file, brand usage guidelines and licences for any images; platform images are not supplied yet, so shared illustrations are used (see docs/vendor-assets-checklist.md).
 * TODO(client): product names (Rally Bar, Rally Bar 2, Tap IP, Brio, Zone) were current on logitech.com on 2026-12-07; confirm which to feature. Logi Dock status could not be confirmed and it is not used.
 * TODO(client): no Microsoft or Zoom certification claim is made; Logitech says to check its certifications page for the latest, so add it only with confirmation.
 * TODO(client): room design and installation services were not confirmed on Logitech's pages; this describes OVEEQ's own service.
 * TODO(client): re-checked against logitech.com on 2026-12-08: the business page names Rally Bar 2, Rally System 2 Pro, Logitech Sync, CollabOS, Logitech Select, MX Brio 705 for Business and Zone Vibe Pro. MeetUp and Logitech Tap IP were not on the page and are no longer featured; Tap controllers are still mentioned in the Teams and Zoom rooms family, so confirm the current controller name with Logitech.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const logitech: Vendor = {
  slug: "logitech",
  category: "software",
  order: 10,
  name: "Logitech",
  area: "communications",
  logo: {
    src: "/assets/logos/partners/logitech.svg",
    alt: "Logitech",
    treatment: "original"
  },
  theme: {
    accent: "#0090c8",
    accentLight: "#4fc0ee",
    deep: "#001c2b",
    glow: "#1fb0e6",
    onAccent: "#ffffff",
    btnFrom: "#0077a6",
    btnTo: "#047baa"
  },
  hero: {
    eyebrow: "Software & Platforms",
    headline: {
      highlight: "Logitech",
      after: "meeting rooms that work"
    },
    paragraph: "Logitech video conferencing systems equip meeting rooms of every size, from huddle rooms to boardrooms. We design, install and support them for Microsoft Teams, Zoom and more.",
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
    eyebrow: "Logitech in Saudi Arabia",
    headline: "Logitech, planned and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We assess your rooms, choose Logitech systems to suit each one, install them and support them afterwards, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who plan, deploy and support Logitech."
      },
      {
        icon: "collaboration",
        title: "Every room assessed",
        text: "We look at each room's size, layout and use before choosing equipment."
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Logitech is recommended only where it fits your design."
      }
    ],
    image: {
      src: "/vendors/logitech/overview.jpg",
      alt: "Logitech on a laptop in an office with the Riyadh skyline and a Saudi flag",
      width: 1600,
      height: 853
    },
    pills: []
  },
  productFamilies: [
    {
      slug: "video-conferencing-rooms",
      title: "Video conferencing rooms",
      text: "Room systems such as Rally Bar 2 and Rally System 2 Pro for spaces from huddle rooms to boardrooms.",
      icon: "collaboration",
      tags: [
        "Huddle to boardroom",
        "Camera and audio fit",
        "Cabling and mounting"
      ],
      image: {
        art: "collab"
      }
    },
    {
      slug: "microsoft-teams-and-zoom-rooms",
      title: "Microsoft Teams and Zoom rooms",
      text: "Room setups built around Microsoft Teams Rooms and Zoom Rooms, with controllers such as Logitech Tap.",
      icon: "communication",
      tags: [
        "Teams Rooms setups",
        "Zoom Rooms setups",
        "Touch controllers"
      ],
      image: {
        art: "voice-contact"
      }
    },
    {
      slug: "personal-devices",
      title: "Personal devices",
      text: "Webcams and headsets, such as MX Brio 705 and Zone Vibe Pro, for people who work from home or desks.",
      icon: "workstations",
      tags: [
        "Webcams",
        "Headsets",
        "Rollout to teams"
      ],
      image: {
        art: "endpoint"
      }
    },
    {
      slug: "room-design-and-installation",
      title: "Room design and installation",
      text: "Room assessment, installation and device management, so every room starts meetings the same way.",
      icon: "it-deployment",
      tags: [
        "Room assessment",
        "Installation",
        "Device management"
      ],
      image: {
        art: "cabling"
      }
    }
  ],
  featuredPlatforms: {
    eyebrow: "Featured Logitech platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Room system",
        name: "Logitech Rally Bar 2",
        text: ["AI-framed video bar for meeting rooms", "Placed and cabled to suit the room", "Set up for your meeting platform"],
        image: {
          art: "meeting-room"
        },
        topic: "Logitech Rally Bar 2",
        verified: false
      },
      {
        kind: "Large room system",
        name: "Logitech Rally System 2 Pro",
        text: ["Video conferencing system for large rooms, boardrooms and training spaces", "Placed and cabled to suit the room", "Set up for your meeting platform"],
        image: {
          art: "switch"
        },
        topic: "Logitech Rally System 2 Pro",
        verified: false
      },
      {
        kind: "Webcam",
        name: "Logitech MX Brio 705 for Business",
        text: ["4K webcam for desks and small rooms", "Rolled out to teams", "Settings standardised"],
        image: {
          art: "surveillance"
        },
        topic: "Logitech MX Brio 705 for Business",
        verified: false
      }
    ]
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Logitech is only part of the answer. How it is licensed, moved and supported matters just as much.",
    cards: [
      {
        icon: "cyber-consulting",
        featured: true,
        title: "Local market knowledge",
        text: "We work with Saudi organisations every day and plan around how they operate."
      },
      {
        icon: "managed-it",
        title: "Rooms planned, not guessed",
        text: "We assess each room and explain the choice, so you know why it fits."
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
    highlight: "with Logitech.",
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
        text: "Ongoing administration, updates and user support so Logitech keeps delivering value."
      }
    ],
    note: "Whichever Logitech systems you choose, they are reviewed, specified, installed and supported through the same four steps."
  },
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Logitech.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does a Logitech review involve?",
        answer: "We look at what you own, how it is used and what you plan next, then explain the options in plain language. A review does not commit you to anything."
      },
      {
        question: "Can you help us move to or from Logitech?",
        answer: "Yes. We plan the move, test it with a small group first and document the steps before cut-over. Where another platform fits better, we say so."
      },
      {
        question: "Which room systems do we need?",
        answer: "It depends on room size, layout and your meeting platform. We assess the rooms and recommend a system for each, explaining the trade-offs."
      },
      {
        question: "Can Logitech rooms work with Teams and Zoom?",
        answer: "Logitech room systems are built for both Microsoft Teams Rooms and Zoom Rooms. We confirm the exact model and platform fit before ordering."
      },
      {
        question: "Who supports it after it goes live?",
        answer: "The same Riyadh team that designed and deployed Logitech stays on to support it, so you deal with one accountable team."
      }
    ],
    verified: false
  },
  cta: {
    tag: "Considering Logitech?",
    title: "Talk to our team about Logitech in Saudi Arabia."
  },
  seo: {
    title: "Logitech | Software & Platforms | OVEEQ Saudi Arabia",
    description: "Logitech video conferencing systems equip meeting rooms of every size, from huddle rooms to boardrooms. We design, install and support them for Microsoft Teams, Zoom and more."
  }
};
