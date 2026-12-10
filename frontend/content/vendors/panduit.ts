import type { Vendor } from "../../lib/content/types";

/**
 * Panduit. All copy is original OVEEQ wording; product names were checked against the vendor's official website.
 * TODO(client): confirm the exact Panduit partnership status and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check Panduit's brand and logo usage guidelines.
 * TODO(client): confirm the product families and platform names (checked against panduit.com: Cat 6A copper cabling, FiberRunner, PatchRunner 2, cabinets and rack systems). No part numbers are listed.
 * TODO(client): the "Installation and testing" family has no Panduit product name, so its tags are descriptive; confirm what OVEEQ actually offers.
 * TODO(client): confirm that OVEEQ offers all four families, the NCA wording and the vendor-independence claim.
 * TODO(client): supply the images listed in docs/vendor-assets-checklist.md and confirm the licence. Until then placeholder panels are shown.
 * TODO(client): re-checked against panduit.com on 2026-12-08: the site shows Data Center and Enterprise Networks solutions, a Base-16 fibre cabling system, intelligent PDUs and fault managed power. The navigation could not be read, so FiberRunner and PatchRunner 2 are kept from the earlier check; confirm them against the Panduit catalogue.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const panduit: Vendor = {
  slug: "panduit",
  category: "infrastructure",
  order: 10,
  name: "Panduit",
  logo: {
    src: "/assets/logos/partners/panduit.png",
    darkSrc: "/assets/logos/partners/panduit-on-dark.png",
    alt: "Panduit",
    treatment: "original",
  },
  theme: {
    accent: "#6386c2",
    accentLight: "#8aabe5",
    deep: "#0d1c36",
    glow: "#7599d6",
    tint: "#f2f7ff",
    ink: "#4c6ea8",
    inkOnDark: "#6689c5",
    btnFrom: "#6386c2",
    btnTo: "#7fa2dd",
    onAccent: "#04060f",
  },
  hero: {
    eyebrow: "Infrastructure & Hardware",
    headline: {
      highlight: "Panduit",
      after: "Structured cabling and pathways",
    },
    paragraph: "Panduit supplies the copper and fibre cabling, cabinets and pathways that carry your network, planned so it stays tidy, cool and easy to change.",
    stats: [
      {
        value: "4",
        label: "Product families",
      },
      {
        value: "4",
        label: "Delivery steps",
      },
      {
        value: "100%",
        label: "Vendor independent",
      },
    ],
  },
  intro: {
    eyebrow: "Panduit in Saudi Arabia",
    headline: "Panduit, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support Panduit cabling and cabinet systems for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who specify, deploy and support Panduit.",
      },
      {
        icon: "data-analytics",
        title: "Sized to your building",
        text: "Designed around your rooms, racks and growth.",
      },
      {
        icon: "managed-it",
        title: "One accountable team",
        text: "The same team designs, deploys and supports it.",
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Panduit is recommended only where it fits your design.",
      },
    ],
    image: {
      src: "/vendors/panduit/intro.webp",
      alt: "Illustration of structured cabling, a patch panel and an overhead cable pathway",
    },
    pills: [],
  },
  productFamilies: [
    {
      slug: "copper-fibre-cabling",
      title: "Copper and fibre cabling",
      text: "Structured cabling for offices and data centres, with copper and fibre chosen for the speeds you need today and later.",
      icon: "networking",
      tags: ["Cat 6A copper", "Fibre optic", "Base-16 fibre system"],
      image: {
        src: "/vendors/panduit/families/copper-fibre-cabling.webp",
        alt: "Patch panel with neatly arranged copper and fibre cables",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "cabinets-cable-management",
      title: "Cabinets and cable management",
      text: "Cabinets, racks and cable managers that keep cables organised and airflow clear.",
      icon: "servers-storage",
      tags: ["Cabinets and racks", "Vertical managers", "Horizontal managers"],
      image: {
        src: "/vendors/panduit/families/cabinets-cable-management.webp",
        alt: "Network cabinet with organised cabling",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "pathways",
      title: "Pathways",
      text: "Overhead and in-rack routes that protect cables and keep fibre within its bend limits.",
      icon: "power-dc",
      tags: ["FiberRunner", "Overhead routing", "Cable protection"],
      image: {
        src: "/vendors/panduit/families/pathways.webp",
        alt: "Overhead cable pathway above data centre cabinets",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "installation-testing",
      title: "Installation and testing",
      text: "Installation by our team, with every link tested and documented at handover.",
      icon: "it-deployment",
      tags: ["Installation", "Link testing", "Documentation"],
      image: {
        src: "/vendors/panduit/families/installation-testing.webp",
        alt: "Engineer testing a network cable link",
        width: 800,
        height: 600,
      },
    },
  ],
  featuredPlatforms: {
    eyebrow: "Featured Panduit platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the Panduit platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Pathways",
        name: "FiberRunner",
        text: ["Enclosed overhead routing system for fibre and cable"],
        image: {
          art: "fiberpath",
        },
        topic: "Panduit FiberRunner",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Copper cabling",
        name: "Cat 6A copper cabling",
        text: ["Structured copper cabling for high-speed networks and PoE"],
        image: {
          art: "cabling",
        },
        topic: "Panduit Cat 6A copper cabling",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Cable management",
        name: "PatchRunner 2",
        text: ["Vertical cable management for high-density cabinets"],
        image: {
          art: "cablemanager",
        },
        topic: "Panduit PatchRunner 2",
        cta: "Talk to us",
        verified: true,
      },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Panduit technology is only part of the answer. How it is chosen, deployed and supported matters just as much.",
    cards: [
      {
        icon: "cyber-consulting",
        featured: true,
        title: "Local market knowledge",
        text: "We work with Saudi organisations every day and design around how they operate.",
      },
      {
        icon: "it-deployment",
        title: "End-to-end service",
        text: "Specification, deployment and ongoing support from one team, so nothing falls between suppliers.",
      },
      {
        icon: "managed-it",
        title: "A Saudi-focused approach",
        text: "Planning that takes account of Saudi requirements, including NCA obligations where they apply.",
      },
    ],
  },
  process: {
    eyebrow: "How we work",
    headline: "How we work with",
    highlight: "Panduit.",
    paragraph: "Every infrastructure project follows the same disciplined path, whichever brand fits best.",
    steps: [
      {
        number: 1,
        illustration: "assess",
        title: "Assess",
        text: "We survey your rooms, cabinets, existing cabling and growth plans before recommending anything.",
      },
      {
        number: 2,
        illustration: "specify",
        title: "Specify",
        text: "We specify the cabling, cabinet and pathway design, compare options across brands, and document it.",
      },
      {
        number: 3,
        illustration: "deploy",
        title: "Deploy",
        text: "Installation and labelling with minimal disruption, with every link tested and fully documented.",
      },
      {
        number: 4,
        illustration: "support",
        title: "Support",
        text: "Handover, change support and lifecycle management, and a local team that answers when you call.",
      },
    ],
    note: "Whatever is specified, Panduit is documented, tested and handed over with the same process we apply to every platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Panduit.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for Panduit projects?",
        answer: "We specify the cabling, cabinet and pathway design, install and label it, test every link and document it at handover. The work is planned with your racks and equipment, not in isolation.",
      },
      {
        question: "How do we choose between copper and fibre?",
        answer: "We choose by the speeds you need today and later. Panduit offers Cat 6A copper and fibre systems, including a Base-16 fibre system. We specify the right mix for your building or data centre and document it.",
      },
      {
        question: "Do you test the cabling after installation?",
        answer: "Yes. Every link is tested and documented at handover, so you receive a record of what was installed and how it performed.",
      },
      {
        question: "What do you look at before recommending Panduit?",
        answer: "We survey your rooms, cabinets, existing cabling and growth plans before recommending anything. We then compare options across brands, so Panduit is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers handover, change support and lifecycle management, and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: {
    tag: "Considering Panduit?",
    title: "Talk to our Panduit specialists in Saudi Arabia.",
  },
  seo: {
    title: "Panduit | Infrastructure & Hardware | OVEEQ Saudi Arabia",
    description: "Structured cabling, cabinets and pathways from Panduit, specified and installed by our Riyadh team for Saudi organisations.",
  },
};
