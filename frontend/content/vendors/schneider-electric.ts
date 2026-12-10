import type { Vendor } from "../../lib/content/types";

/**
 * Schneider Electric. All copy is original OVEEQ wording; product names were checked against the vendor's official website.
 * TODO(client): confirm the exact Schneider Electric / APC partnership status and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check Schneider Electric's and APC's brand and logo usage guidelines (no dark-background logo file exists yet; the original logo is used).
 * TODO(client): confirm the product families and platform names (checked against se.com: APC Smart-UPS, Easy UPS, Galaxy, NetShelter, EcoStruxure IT). No models are listed.
 * TODO(client): the "Maintenance" family has no verified product name, so its tags are descriptive; confirm what OVEEQ actually offers.
 * TODO(client): the Schneider Electric headline was shortened from "Power and data centre infrastructure" to stay within 3 lines; please approve.
 * TODO(client): confirm that OVEEQ offers all four families, the NCA wording and the vendor-independence claim.
 * TODO(client): supply the images listed in docs/vendor-assets-checklist.md and confirm the licence. Until then placeholder panels are shown.
 * TODO(client): re-checked against se.com on 2026-12-08 (EcoStruxure Data Center Solutions and Networks page): APC Smart-UPS, Galaxy UPS, APC NetShelter, Uniflair cooling, EcoStruxure IT Advisor, DCIM and EcoCare services. Easy UPS and rack PDUs were not on the page and are kept from the earlier check. The slug 'racks-power-distribution' is kept for stable links.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const schneiderElectric: Vendor = {
  slug: "schneider-electric",
  category: "infrastructure",
  order: 9,
  name: "Schneider Electric",
  logo: {
    src: "/assets/logos/partners/schneiderelectric.svg",
    alt: "Schneider Electric",
    treatment: "original",
  },
  theme: {
    accent: "#3dcd58",
    accentLight: "#78f387",
    deep: "#002505",
    glow: "#3dcd58",
    tint: "#edfced",
    ink: "#0a812b",
    inkOnDark: "#3dcd58",
    btnFrom: "#3dcd58",
    btnTo: "#69ea7a",
    onAccent: "#04060f",
  },
  hero: {
    eyebrow: "Infrastructure & Hardware",
    headline: {
      highlight: "Schneider Electric",
      after: "Data centre power",
    },
    paragraph: "Schneider Electric and APC provide the power protection, racks and monitoring that keep servers and network equipment running day and night.",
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
    eyebrow: "Schneider Electric in Saudi Arabia",
    headline: "Schneider Electric, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support Schneider Electric power and rack infrastructure for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who specify, deploy and support Schneider Electric.",
      },
      {
        icon: "data-analytics",
        title: "Sized to your load",
        text: "Chosen around your equipment, runtime and growth.",
      },
      {
        icon: "managed-it",
        title: "One accountable team",
        text: "The same team designs, deploys and supports it.",
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Schneider Electric is recommended only where it fits your design.",
      },
    ],
    image: {
      src: "/vendors/schneider-electric/intro.webp",
      alt: "Illustration of a UPS, an equipment rack and a monitoring dashboard",
    },
    pills: [],
  },
  productFamilies: [
    {
      slug: "ups-systems",
      title: "UPS systems",
      text: "Power protection from a single rack to a full data centre, sized to your load and the runtime you need.",
      icon: "power-dc",
      tags: ["Smart-UPS", "Easy UPS", "Galaxy UPS"],
      image: {
        src: "/vendors/schneider-electric/families/ups-systems.webp",
        alt: "UPS units installed beside equipment racks",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "racks-power-distribution",
      title: "Racks, cooling and power distribution",
      text: "Racks for IT equipment, with the cooling and power distribution around them, planned together with your cabling.",
      icon: "servers-storage",
      tags: ["NetShelter racks", "Uniflair cooling", "Rack PDUs"],
      image: {
        src: "/vendors/schneider-electric/families/racks-power-distribution.webp",
        alt: "Rack cabinets with rack power distribution units",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "monitoring",
      title: "Monitoring",
      text: "See the state of your power and rack equipment from one place, and get alerts before small problems become outages.",
      icon: "data-analytics",
      tags: ["EcoStruxure IT", "EcoStruxure IT Advisor", "DCIM software"],
      image: {
        src: "/vendors/schneider-electric/families/monitoring.webp",
        alt: "Dashboard showing power and equipment status",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "maintenance",
      title: "Maintenance",
      text: "Planned maintenance and local support that keeps your power equipment ready when you need it.",
      icon: "managed-it",
      tags: ["Planned maintenance", "EcoCare services", "Local support"],
      image: {
        src: "/vendors/schneider-electric/families/maintenance.webp",
        alt: "Engineer servicing a UPS in an equipment room",
        width: 800,
        height: 600,
      },
    },
  ],
  // REMOVED featured platform (kept for later, exactly 3 are shown): Galaxy (UPS): Three-phase UPS for larger sites and data centres
  featuredPlatforms: {
    eyebrow: "Featured Schneider Electric platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the Schneider Electric platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "UPS",
        name: "APC Smart-UPS",
        text: ["Power protection for servers, network and business equipment"],
        image: {
          art: "ups",
        },
        topic: "Schneider Electric APC Smart-UPS",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Racks",
        name: "NetShelter",
        text: ["Racks and enclosures for IT equipment"],
        image: {
          art: "rack",
        },
        topic: "Schneider Electric NetShelter",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Monitoring",
        name: "EcoStruxure IT",
        text: ["Monitoring and management for power and IT equipment"],
        image: {
          art: "monitoring",
        },
        topic: "Schneider Electric EcoStruxure IT",
        cta: "Talk to us",
        verified: true,
      },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Schneider Electric technology is only part of the answer. How it is chosen, deployed and supported matters just as much.",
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
    highlight: "Schneider Electric.",
    paragraph: "Every infrastructure project follows the same disciplined path, whichever brand fits best.",
    steps: [
      {
        number: 1,
        illustration: "assess",
        title: "Assess",
        text: "We review your equipment, load, runtime needs and room conditions before recommending anything.",
      },
      {
        number: 2,
        illustration: "specify",
        title: "Specify",
        text: "We size the power and rack design, compare options across brands, and document it.",
      },
      {
        number: 3,
        illustration: "deploy",
        title: "Deploy",
        text: "Installation, configuration and cut-over with minimal disruption, tested and fully documented.",
      },
      {
        number: 4,
        illustration: "support",
        title: "Support",
        text: "Monitoring, maintenance and lifecycle management, and a local team that answers when you call.",
      },
    ],
    note: "Whatever is specified, Schneider Electric is documented, tested and handed over with the same process we apply to every platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Schneider Electric.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for Schneider Electric projects?",
        answer: "We size the power and rack design, install and configure it, and manage the cut-over with minimal disruption. We document it and, where it is part of the agreed service, support it afterwards.",
      },
      {
        question: "How do we size a UPS?",
        answer: "We size it to your load and the runtime you need, from a single rack with Smart-UPS to a full data centre with Galaxy UPS. We confirm both figures during the assessment before recommending a model.",
      },
      {
        question: "Can we monitor power and rack equipment from one place?",
        answer: "EcoStruxure IT shows the state of your power and rack equipment in one place and gives alerts before small problems become outages. We set it up and document how your team uses it.",
      },
      {
        question: "What do you look at before recommending Schneider Electric?",
        answer: "We review your equipment, load, runtime needs and room conditions before recommending anything. We then compare options across brands, so Schneider Electric is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers monitoring, maintenance and lifecycle management, and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: {
    tag: "Considering Schneider Electric?",
    title: "Talk to our Schneider Electric specialists in Saudi Arabia.",
  },
  seo: {
    title: "Schneider Electric | Infrastructure & Hardware | OVEEQ Saudi Arabia",
    description: "UPS systems, racks, power distribution and monitoring from Schneider Electric, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
