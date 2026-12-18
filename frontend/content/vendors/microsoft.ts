import type { Vendor } from "../../lib/content/types";

/**
 * Microsoft (Software & Platforms). All copy is original OVEEQ wording; product names come from the vendor's official site.
 * TODO(client): confirm the wording about OVEEQ's Microsoft activity (intro paragraph) and the "Local market knowledge" card. No partner level, award or certification is claimed anywhere.
 * TODO(client): approve each FAQ answer. faq.verified stays false, so no FAQ structured data is published until you approve them.
 * TODO(client): check every featured platform and product name against the vendor's official site before launch (names below were checked on 2026-12-07; items marked verified: false still need your confirmation).
 * TODO(client): confirm the logo file, brand usage guidelines and licences for any images; platform images are not supplied yet, so shared illustrations are used (see docs/vendor-assets-checklist.md).
 * TODO(client): confirm the Microsoft 365 and Azure plan names you want shown; the official plan pages could not be read during research, so no plan names are used.
 * TODO(client): Windows Server 2025 and SQL Server 2025 were current on microsoft.com on 2026-12-07; Windows Server 2028 is only a preview. Confirm which versions to mention.
 * TODO(client): the old names Azure AD and Endpoint Manager are no longer used; Entra ID and Intune are the current names.
 * TODO(client): re-checked against microsoft.com and azure.microsoft.com on 2026-12-08: current names confirmed (Microsoft 365, Teams, Exchange, SharePoint, OneDrive, Defender, Intune, Entra ID, Azure Virtual Desktop, Azure Backup and Site Recovery). No change was needed to the product names on this page.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const microsoft: Vendor = {
  slug: "microsoft",
  category: "software",
  order: 1,
  name: "Microsoft",
  area: "productivity",
  logo: {
    src: "/assets/logos/partners/microsoft.svg",
    alt: "Microsoft",
    treatment: "original"
  },
  theme: {
    accent: "#0078d4",
    accentLight: "#4da3e6",
    deep: "#00213f",
    glow: "#2b88d8",
    onAccent: "#ffffff",
    btnFrom: "#0071c7",
    btnTo: "#0876ca"
  },
  hero: {
    eyebrow: "Software & Platforms",
    headline: {
      highlight: "Microsoft",
      after: "productivity, cloud and identity"
    },
    paragraph: "Microsoft 365, Azure, Entra ID and Windows Server underpin how most organisations work and run applications. We help you license, migrate and manage them with care.",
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
    eyebrow: "Microsoft in Saudi Arabia",
    headline: "Microsoft, planned and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We review your Microsoft licensing, plan moves to Microsoft 365 and Azure, and support the platforms once they are live, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who plan, deploy and support Microsoft."
      },
      {
        icon: "cloud-services",
        title: "Licensing made clear",
        text: "Editions and subscriptions explained in plain language and matched to who uses what."
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Microsoft is recommended only where it fits your design."
      }
    ],
    image: {
      src: "/vendors/microsoft/overview.jpg",
      alt: "Microsoft on a laptop in an office with the Riyadh skyline and a Saudi flag",
      width: 1600,
      height: 853
    },
    pills: []
  },
  productFamilies: [
    {
      slug: "microsoft-365",
      title: "Microsoft 365",
      text: "Email, Teams, SharePoint and Office apps, with tenant setup, migration and governance for your users.",
      icon: "collaboration",
      tags: [
        "Tenant setup and governance",
        "Mailbox and file migration",
        "Teams and SharePoint planning"
      ],
      image: {
        src: "/vendors/microsoft/microsoft-365.png",
        alt: "",
        width: 859,
        height: 540
      }
    },
    {
      slug: "azure",
      title: "Azure",
      text: "Cloud infrastructure and services, designed around cost, security and resilience.",
      icon: "cloud-services",
      tags: [
        "Landing zone design",
        "Workload migration planning",
        "Cost and access review"
      ],
      image: {
        src: "/vendors/microsoft/azure.png",
        alt: "",
        width: 750,
        height: 750
      }
    },
    {
      slug: "identity-and-devices",
      title: "Identity and devices",
      text: "Microsoft Entra ID and Intune for secure sign-in and managed devices across your organisation.",
      icon: "identity",
      tags: [
        "Sign-in and access policies",
        "Device enrolment and policies",
        "Rollout in stages"
      ],
      image: {
        src: "/vendors/microsoft/identity-and-devices.png",
        alt: "",
        width: 754,
        height: 550
      }
    },
    {
      slug: "windows-server-and-sql-server",
      title: "Windows Server and SQL Server",
      text: "Server and database licensing and upgrades for on-premises and hybrid environments.",
      icon: "servers-storage",
      tags: [
        "Licence review for servers",
        "Upgrade planning",
        "Hybrid options"
      ],
      image: {
        src: "/vendors/microsoft/windows-server-and-sql-server.png",
        alt: "",
        width: 1596,
        height: 804
      }
    }
  ],
  featuredPlatforms: {
    eyebrow: "Featured Microsoft platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Identity",
        name: "Microsoft Entra ID",
        text: [
          "Sign-in and access policy design",
          "Rollout to your users in stages",
          "Reviewed alongside your licences"
        ],
        image: {
          art: "mfa"
        },
        topic: "Microsoft Entra ID",
        verified: false
      },
      {
        kind: "Device management",
        name: "Microsoft Intune",
        text: [
          "Enrolment and policy setup",
          "Application deployment",
          "Checked against what each user needs"
        ],
        image: {
          art: "endpoint"
        },
        topic: "Microsoft Intune",
        verified: false
      },
      {
        kind: "Server platform",
        name: "Windows Server 2025",
        text: [
          "Upgrade and migration planning",
          "Licence review before you move",
          "Testing ahead of cut-over"
        ],
        image: {
          art: "virtual-stack"
        },
        topic: "Windows Server 2025",
        verified: false
      }
    ]
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Microsoft is only part of the answer. How it is licensed, moved and supported matters just as much.",
    cards: [
      {
        icon: "cyber-consulting",
        featured: true,
        title: "Local market knowledge",
        text: "We work with Saudi organisations every day and plan around how they operate."
      },
      {
        icon: "managed-it",
        title: "Licensing in plain language",
        text: "We explain editions and renewals clearly, and recommend only what your people will use."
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
    highlight: "with Microsoft.",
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
        text: "Ongoing administration, updates and user support so Microsoft keeps delivering value."
      }
    ],
    note: "Whichever Microsoft services you use, they are reviewed, licensed, moved and supported through the same four steps."
  },
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Microsoft.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does a Microsoft review involve?",
        answer: "We look at what you own, how it is used and what you plan next, then explain the options in plain language. A review does not commit you to anything."
      },
      {
        question: "Can you help us move to or from Microsoft?",
        answer: "Yes. We plan the move, test it with a small group first and document the steps before cut-over. Where another platform fits better, we say so."
      },
      {
        question: "Do you look after Microsoft renewals?",
        answer: "We keep track of renewal dates, review usage before each one and explain the options, so renewals are planned rather than rushed."
      },
      {
        question: "Can you help us move to Microsoft 365 or Azure?",
        answer: "Yes. We plan the move, test it with a small group first and document the steps before cut-over, so your users know what to expect."
      },
      {
        question: "Who supports it after it goes live?",
        answer: "The same Riyadh team that designed and deployed Microsoft stays on to support it, so you deal with one accountable team."
      }
    ],
    verified: false
  },
  cta: {
    tag: "Considering Microsoft?",
    title: "Talk to our team about Microsoft in Saudi Arabia."
  },
  seo: {
    title: "Microsoft | Software & Platforms | OVEEQ Saudi Arabia",
    description: "Microsoft 365, Azure, Entra ID and Windows Server underpin how most organisations work and run applications. We help you license, migrate and manage them with care."
  }
};
