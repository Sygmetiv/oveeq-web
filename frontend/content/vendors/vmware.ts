import type { Vendor } from "../../lib/content/types";

/**
 * VMware (Software & Platforms). All copy is original OVEEQ wording; product names come from the vendor's official site.
 * TODO(client): confirm the wording about OVEEQ's VMware activity (intro paragraph) and the "Local market knowledge" card. No partner level, award or certification is claimed anywhere.
 * TODO(client): approve each FAQ answer. faq.verified stays false, so no FAQ structured data is published until you approve them.
 * TODO(client): check every featured platform and product name against the vendor's official site before launch (names below were checked on 2026-12-07; items marked verified: false still need your confirmation).
 * TODO(client): confirm the logo file, brand usage guidelines and licences for any images; platform images are not supplied yet, so shared illustrations are used (see docs/vendor-assets-checklist.md).
 * TODO(client): confirm how OVEEQ describes the brand. Broadcom's own pages say "VMware by Broadcom"; no ownership wording beyond that is used.
 * TODO(client): product names come from Broadcom's offer-lineup article (VMware Cloud Foundation, VMware vSphere Foundation, vSphere Standard, vSphere Essentials Plus, vSAN). "Enterprise Plus" could not be confirmed as a current edition and is not used.
 * TODO(client): licensing is described only as subscription or term, counted by cores (per Broadcom's licensing pages); confirm before adding more detail. No prices or minimums are quoted.
 * TODO(client): re-checked against vmware.com on 2026-12-08: VMware Cloud Foundation is shown as vSphere, vSAN, NSX, VCF Operations and VCF Automation, with vSphere Kubernetes Service, VCF Private AI Services and vSphere Foundation alongside. The VMware pages read do not state the Broadcom relationship or the licensing model in their text; the Broadcom and subscription wording comes from earlier research and must be confirmed by the client.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const vmware: Vendor = {
  slug: "vmware",
  category: "software",
  order: 2,
  name: "VMware",
  area: "virtualisation",
  logo: {
    src: "/assets/logos/partners/vmware.svg",
    alt: "VMware by Broadcom",
    treatment: "original"
  },
  theme: {
    accent: "#5a9a1c",
    accentLight: "#8cc84b",
    deep: "#10240a",
    glow: "#78b83a",
    onAccent: "#ffffff",
    btnFrom: "#4b8017",
    btnTo: "#4b8017"
  },
  hero: {
    eyebrow: "Software & Platforms",
    headline: {
      highlight: "VMware",
      after: "virtualisation and private cloud"
    },
    paragraph: "VMware by Broadcom provides vSphere and VMware Cloud Foundation for virtual and private cloud environments, now sold on subscription terms. We help you plan around that change.",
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
    eyebrow: "VMware in Saudi Arabia",
    headline: "VMware, planned and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We review your VMware environment, explain the move to subscription licensing and plan upgrades or migrations, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who plan, deploy and support VMware."
      },
      {
        icon: "cloud-migration",
        title: "Licensing explained",
        text: "Subscription licensing broken down in plain terms, so you license what you actually run."
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "VMware is recommended only where it fits your design."
      }
    ],
    image: {
      src: "/vendors/vmware/overview.jpg",
      alt: "VMware on a laptop in an office with the Riyadh skyline and a Saudi flag",
      width: 1600,
      height: 853
    },
    pills: []
  },
  productFamilies: [
    {
      slug: "vmware-cloud-foundation",
      title: "VMware Cloud Foundation",
      text: "A private cloud platform that brings compute, storage, networking and management together.",
      icon: "cloud-services",
      tags: ["vSphere, vSAN and NSX", "VCF Operations and Automation", "Phased adoption"],
      image: {
        src: "/vendors/vmware/vmware-cloud-foundation.png",
        alt: "",
        width: 400,
        height: 400
      }
    },
    {
      slug: "vmware-vsphere-foundation",
      title: "VMware vSphere Foundation",
      text: "Virtualisation with operations tooling for mid-sized environments, to run more workloads on fewer hosts.",
      icon: "servers-storage",
      tags: [
        "Host and cluster design",
        "Consolidation planning",
        "Operations tooling"
      ],
      image: {
        src: "/vendors/vmware/vmware-vsphere-foundation.png",
        alt: "",
        width: 960,
        height: 720
      }
    },
    {
      slug: "licensing-review",
      title: "Licensing review",
      text: "Core-based subscription licensing explained, with renewals planned ahead of time.",
      icon: "cloud-migration",
      tags: [
        "Review of what you run",
        "Core counts and renewals",
        "Options laid out side by side"
      ],
      image: {
        art: "licence-key"
      }
    },
    {
      slug: "upgrades-and-migrations",
      title: "Upgrades and migrations",
      text: "Planned upgrades, and moves to other platforms where that is the better fit, with testing before cut-over.",
      icon: "it-deployment",
      tags: [
        "Upgrade planning",
        "Workload migration",
        "Testing and rollback plans"
      ],
      image: {
        art: "patching"
      }
    }
  ],
  featuredPlatforms: {
    eyebrow: "Featured VMware platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Private cloud platform",
        name: "VMware Cloud Foundation",
        text: [
          "Compute, storage and networking designed together",
          "Adopted in phases",
          "Reviewed against your licences"
        ],
        image: {
          art: "cloudservices"
        },
        topic: "VMware Cloud Foundation",
        verified: false
      },
      {
        kind: "Virtualisation",
        name: "VMware vSphere Foundation",
        text: [
          "Host and cluster design",
          "Capacity planned around your workloads",
          "Upgrades planned with testing"
        ],
        image: {
          art: "virtual-stack"
        },
        topic: "VMware vSphere Foundation",
        verified: false
      },
      {
        kind: "Storage",
        name: "VMware vSAN",
        text: [
          "Storage built into your hosts",
          "Sized for the workloads on top",
          "Capacity reviewed as you grow"
        ],
        image: {
          art: "nas"
        },
        topic: "VMware vSAN",
        verified: false
      }
    ]
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "VMware is only part of the answer. How it is licensed, moved and supported matters just as much.",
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
        text: "We lay out the licensing change clearly, and recommend only what your environment needs."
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
    highlight: "with VMware.",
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
        text: "Ongoing administration, updates and user support so VMware keeps delivering value."
      }
    ],
    note: "Whether you stay on VMware or plan a move, the same four steps apply: review, license, migrate and support."
  },
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about VMware.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does a VMware review involve?",
        answer: "We look at what you own, how it is used and what you plan next, then explain the options in plain language. A review does not commit you to anything."
      },
      {
        question: "Can you help us move to or from VMware?",
        answer: "Yes. We plan the move, test it with a small group first and document the steps before cut-over. Where another platform fits better, we say so."
      },
      {
        question: "What changed in how VMware is licensed?",
        answer: "Broadcom now sells VMware as subscription or term licences, counted by processor cores. We review what you run and explain your options in plain language."
      },
      {
        question: "Can you help if we want to move away from VMware?",
        answer: "Yes. We assess the workloads, compare platforms honestly and plan any migration in stages, with testing and a rollback plan."
      },
      {
        question: "Who supports it after it goes live?",
        answer: "The same Riyadh team that designed and deployed VMware stays on to support it, so you deal with one accountable team."
      }
    ],
    verified: false
  },
  cta: {
    tag: "Considering VMware?",
    title: "Talk to our team about VMware in Saudi Arabia."
  },
  seo: {
    title: "VMware | Software & Platforms | OVEEQ Saudi Arabia",
    description: "VMware by Broadcom provides vSphere and VMware Cloud Foundation for virtual and private cloud environments, now sold on subscription terms. We help you plan around that change."
  }
};
