import type { Vendor } from "../../lib/content/types";

/**
 * Red Hat (Software & Platforms). All copy is original OVEEQ wording; product names come from the vendor's official site.
 * TODO(client): confirm the wording about OVEEQ's Red Hat activity (intro paragraph) and the "Local market knowledge" card. No partner level, award or certification is claimed anywhere.
 * TODO(client): approve each FAQ answer. faq.verified stays false, so no FAQ structured data is published until you approve them.
 * TODO(client): check every featured platform and product name against the vendor's official site before launch (names below were checked on 2026-12-07; items marked verified: false still need your confirmation).
 * TODO(client): confirm the logo file, brand usage guidelines and licences for any images; platform images are not supplied yet, so shared illustrations are used (see docs/vendor-assets-checklist.md).
 * TODO(client): subscription tiers (for example Standard or Premium) could not be confirmed on redhat.com, so none are named.
 * TODO(client): redhat.com says Red Hat has been joined with IBM since 2019; no ownership wording is used on the page. Confirm if you want it.
 * TODO(client): re-checked against redhat.com on 2026-12-08: Red Hat Enterprise Linux, OpenShift, Ansible Automation Platform, OpenShift AI, OpenShift Virtualization, Satellite, Quay, Advanced Cluster Management and Red Hat Lightspeed (the former Insights) are current. Confirm whether OVEEQ supports OpenShift Virtualization and Satellite before launch.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const redHat: Vendor = {
  slug: "red-hat",
  category: "software",
  order: 4,
  name: "Red Hat",
  area: "open-source",
  logo: {
    src: "/assets/logos/partners/redhat.svg",
    alt: "Red Hat",
    treatment: "original"
  },
  theme: {
    accent: "#ee0000",
    accentLight: "#ff6b5e",
    deep: "#2a0000",
    glow: "#ff3b30",
    onAccent: "#ffffff",
    btnFrom: "#e00000",
    btnTo: "#e61513"
  },
  hero: {
    eyebrow: "Software & Platforms",
    headline: {
      highlight: "Red Hat",
      after: "enterprise open source"
    },
    paragraph: "Red Hat provides Red Hat Enterprise Linux, OpenShift and Ansible Automation Platform, so open-source technology can run with enterprise support. We deploy and look after them.",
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
    eyebrow: "Red Hat in Saudi Arabia",
    headline: "Red Hat, planned and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We deploy and support Red Hat platforms for teams that want open-source flexibility with a supported foundation, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who plan, deploy and support Red Hat."
      },
      {
        icon: "servers-storage",
        title: "A supported foundation",
        text: "Open-source flexibility with subscriptions and support planned from the start."
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Red Hat is recommended only where it fits your design."
      }
    ],
    image: {
      src: "/vendors/red-hat/overview.jpg",
      alt: "Red Hat on a laptop in an office with the Riyadh skyline and a Saudi flag",
      width: 1600,
      height: 853
    },
    pills: []
  },
  productFamilies: [
    {
      slug: "red-hat-enterprise-linux",
      title: "Red Hat Enterprise Linux",
      text: "A supported Linux platform for servers and applications, with patching and lifecycle planned.",
      icon: "servers-storage",
      tags: [
        "Server builds",
        "Patching and updates",
        "Lifecycle planning"
      ],
      image: {
        art: "rack"
      }
    },
    {
      slug: "red-hat-openshift",
      title: "Red Hat OpenShift",
      text: "A container platform for building, running and managing modern applications.",
      icon: "cloud-services",
      tags: ["Cluster design", "OpenShift Virtualization", "Operations handover"],
      image: {
        art: "containers"
      }
    },
    {
      slug: "ansible-automation-platform",
      title: "Ansible Automation Platform",
      text: "Automation for configuration, provisioning and repetitive operations.",
      icon: "system-integration",
      tags: [
        "Playbook design",
        "Provisioning automation",
        "Team enablement"
      ],
      image: {
        art: "automation"
      }
    },
    {
      slug: "subscriptions-and-support",
      title: "Subscriptions and support",
      text: "Subscription management, support access and renewals, kept clear and in one place.",
      icon: "managed-it",
      tags: ["Subscription review", "Red Hat Satellite", "Renewal planning"],
      image: {
        art: "licence-key"
      }
    }
  ],
  featuredPlatforms: {
    eyebrow: "Featured Red Hat platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Operating system",
        name: "Red Hat Enterprise Linux",
        text: [
          "Server builds to your standard",
          "Patching and updates planned",
          "Lifecycle reviewed with you"
        ],
        image: {
          art: "patching"
        },
        topic: "Red Hat Enterprise Linux",
        verified: false
      },
      {
        kind: "Container platform",
        name: "Red Hat OpenShift",
        text: [
          "Cluster design and setup",
          "Applications onboarded in stages",
          "Handover to your team"
        ],
        image: {
          art: "cloudservices"
        },
        topic: "Red Hat OpenShift",
        verified: false
      },
      {
        kind: "Automation",
        name: "Red Hat Ansible Automation Platform",
        text: [
          "Repeatable provisioning",
          "Playbooks documented",
          "Your team trained to extend them"
        ],
        image: {
          art: "integration"
        },
        topic: "Red Hat Ansible Automation Platform",
        verified: false
      }
    ]
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Red Hat is only part of the answer. How it is licensed, moved and supported matters just as much.",
    cards: [
      {
        icon: "cyber-consulting",
        featured: true,
        title: "Local market knowledge",
        text: "We work with Saudi organisations every day and plan around how they operate."
      },
      {
        icon: "managed-it",
        title: "Subscriptions in plain language",
        text: "We explain subscriptions and support access clearly, and recommend only what you will use."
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
    highlight: "with Red Hat.",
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
        text: "Ongoing administration, updates and user support so Red Hat keeps delivering value."
      }
    ],
    note: "Whichever Red Hat platform you use, it goes through the same four steps: review, license, migrate and support."
  },
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Red Hat.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does a Red Hat review involve?",
        answer: "We look at what you own, how it is used and what you plan next, then explain the options in plain language. A review does not commit you to anything."
      },
      {
        question: "Can you help us move to or from Red Hat?",
        answer: "Yes. We plan the move, test it with a small group first and document the steps before cut-over. Where another platform fits better, we say so."
      },
      {
        question: "How are Red Hat subscriptions managed?",
        answer: "We review what you run, match it to the right subscriptions and keep track of renewal dates, so support access is never in doubt."
      },
      {
        question: "Can you help us start with containers?",
        answer: "Yes. We assess your applications, design a small first cluster and move workloads across in stages, with documentation for your team."
      },
      {
        question: "Who supports it after it goes live?",
        answer: "The same Riyadh team that designed and deployed Red Hat stays on to support it, so you deal with one accountable team."
      }
    ],
    verified: false
  },
  cta: {
    tag: "Considering Red Hat?",
    title: "Talk to our team about Red Hat in Saudi Arabia."
  },
  seo: {
    title: "Red Hat | Software & Platforms | OVEEQ Saudi Arabia",
    description: "Red Hat provides Red Hat Enterprise Linux, OpenShift and Ansible Automation Platform, so open-source technology can run with enterprise support. We deploy and look after them."
  }
};
