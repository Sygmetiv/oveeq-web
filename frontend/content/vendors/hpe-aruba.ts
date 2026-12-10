import type { Vendor } from "../../lib/content/types";

/**
 * HPE / Aruba. All copy is original OVEEQ wording; product names were checked against the vendor's official website.
 * TODO(client): confirm the exact HPE / Aruba partnership status and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check HPE and Aruba brand and logo usage guidelines (the vendor is now branded HPE Aruba Networking; the menu name "HPE / Aruba" is kept).
 * TODO(client): confirm the product families and platform names (checked against hpe.com: AOS-CX switches, access points, ClearPass, Central). Wi-Fi 7 access point models could not be confirmed, so no model names are listed.
 * TODO(client): confirm that OVEEQ offers all four families, the NCA wording and the vendor-independence claim.
 * TODO(client): supply the images listed in docs/vendor-assets-checklist.md and confirm the licence. Until then placeholder panels are shown.
 * TODO(client): re-checked against hpe.com/us/en/networking.html on 2026-12-08: Aruba products now appear as HPE Aruba Networking and HPE Networking (CX and EX switches, Aruba Central, SASE), and HPE has added HPE Juniper Networking (Mist, Marvis, PTX, QFX, SRX) after the Juniper acquisition. Mist and Marvis are mentioned as tags only: confirm whether OVEEQ offers the Juniper line before featuring it. ClearPass is not on that page and is kept from the earlier check.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const hpeAruba: Vendor = {
  slug: "hpe-aruba",
  category: "infrastructure",
  order: 3,
  name: "HPE / Aruba",
  logo: {
    src: "/assets/logos/partners/aruba.png",
    darkSrc: "/assets/logos/partners/aruba-on-dark-hd.png",
    alt: "HPE / Aruba",
    treatment: "original",
  },
  theme: {
    accent: "#fe8300",
    accentLight: "#ffc096",
    deep: "#311400",
    glow: "#fe8300",
    tint: "#fff5ee",
    ink: "#ad5700",
    inkOnDark: "#fe8300",
    btnFrom: "#fe8300",
    btnTo: "#feb27f",
    onAccent: "#04060f",
  },
  hero: {
    eyebrow: "Infrastructure & Hardware",
    headline: {
      highlight: "HPE / Aruba",
      after: "Secure edge networking",
    },
    paragraph: "HPE Aruba Networking provides campus switching, Wi-Fi and network access control, managed centrally with built-in analytics and security.",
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
    eyebrow: "HPE / Aruba in Saudi Arabia",
    headline: "HPE / Aruba, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support HPE Aruba networks for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who specify, deploy and support HPE / Aruba.",
      },
      {
        icon: "data-analytics",
        title: "Sized to your sites and users",
        text: "Designed around your locations, traffic and growth.",
      },
      {
        icon: "managed-it",
        title: "One accountable team",
        text: "The same team designs, deploys and supports it.",
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "HPE / Aruba is recommended only where it fits your design.",
      },
    ],
    image: {
      src: "/vendors/hpe-aruba/intro.webp",
      alt: "HPE Aruba networking illustration: a stack of switches and a wireless access point, with security, wireless and networking labels",
      width: 1536,
      height: 1024,
    },
    pills: [],
  },
  productFamilies: [
    {
      slug: "cx-switching",
      title: "CX switching",
      text: "Campus access, aggregation and core switching with one operating system, sized to your buildings and growth.",
      icon: "networking",
      tags: ["HPE Networking CX switches", "Campus access", "Aggregation and core"],
      image: {
        src: "/vendors/hpe-aruba/families/cx-switching.webp",
        alt: "Network switch with cabling in a server rack",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "wi-fi-access-points",
      title: "Wi-Fi access points",
      text: "Wireless planned around your floor plans and user density, with site surveys and tuning.",
      icon: "cloud-services",
      tags: ["HPE Aruba Networking access points", "HPE Mist access points", "Wi-Fi controllers"],
      image: {
        src: "/vendors/hpe-aruba/families/wi-fi-access-points.webp",
        alt: "Wi-Fi signal icons over an office floor plan",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "network-access-control",
      title: "Network access control",
      text: "Policies that decide which users and devices get on the network, for staff, guests and IoT.",
      icon: "security-appliances",
      tags: ["ClearPass", "Guest access", "Device profiling"],
      image: {
        src: "/vendors/hpe-aruba/families/network-access-control.webp",
        alt: "Padlock and shield over a network of connected devices",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "central-management",
      title: "Central management",
      text: "One place to configure, monitor and troubleshoot wired and wireless networks across every site.",
      icon: "data-analytics",
      tags: ["HPE Aruba Central", "HPE Mist", "Marvis assistant"],
      image: {
        src: "/vendors/hpe-aruba/families/central-management.webp",
        alt: "Dashboard showing network health across several sites",
        width: 800,
        height: 600,
      },
    },
  ],
  // REMOVED featured platform (kept for later, exactly 3 are shown): Central (Management): Wired and wireless networks managed from one place
  featuredPlatforms: {
    eyebrow: "Featured HPE / Aruba platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the HPE / Aruba platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Switching",
        name: "HPE Networking CX switches",
        text: ["Campus and branch access, aggregation and core"],
        image: {
          art: "switch",
        },
        topic: "HPE Networking CX switches",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Wireless",
        name: "HPE Aruba Networking access points",
        text: ["AI-powered Wi-Fi for offices, campuses and outdoor areas"],
        image: {
          art: "wireless",
        },
        topic: "HPE Aruba Networking access points",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Access control",
        name: "ClearPass",
        text: ["Policy-based network access for users and devices"],
        image: {
          art: "identity",
        },
        topic: "HPE Aruba ClearPass",
        cta: "Talk to us",
        verified: true,
      },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "HPE / Aruba technology is only part of the answer. How it is chosen, deployed and supported matters just as much.",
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
    highlight: "HPE / Aruba.",
    paragraph: "Every infrastructure project follows the same disciplined path, whichever brand fits best.",
    steps: [
      {
        number: 1,
        illustration: "assess",
        title: "Assess",
        text: "We review your sites, users, devices and security needs before recommending anything.",
      },
      {
        number: 2,
        illustration: "specify",
        title: "Specify",
        text: "We size the switching, wireless and access design, compare options across brands, and document it.",
      },
      {
        number: 3,
        illustration: "deploy",
        title: "Deploy",
        text: "Installation, configuration and migration with minimal disruption, tested and fully documented.",
      },
      {
        number: 4,
        illustration: "support",
        title: "Support",
        text: "Monitoring, software and lifecycle management, and a local team that answers when you call.",
      },
    ],
    note: "Whatever is specified, HPE / Aruba is documented, tested and handed over with the same process we apply to every platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about HPE / Aruba.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for HPE / Aruba projects?",
        answer: "We review your sites, users and traffic, size the switching, wireless and access design, deploy it and support it. We propose HPE / Aruba where it fits and compare it with other brands first.",
      },
      {
        question: "Do we need ClearPass as well as switches and Wi-Fi?",
        answer: "Not always. Network access control decides which users and devices get on the network, for staff, guests and IoT. We check whether you need that policy layer or whether switching and Wi-Fi alone cover your design.",
      },
      {
        question: "Can wired and wireless be managed from one place?",
        answer: "HPE Aruba Central is the management option in our HPE / Aruba work, covering wired and wireless networks across every site. We confirm during the assessment whether central management suits your team.",
      },
      {
        question: "What do you look at before recommending HPE / Aruba?",
        answer: "We review your sites, users, devices and security needs before recommending anything. We then compare options across brands, so HPE / Aruba is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers monitoring, software and lifecycle management, and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: {
    tag: "Considering HPE / Aruba?",
    title: "Talk to our HPE / Aruba specialists in Saudi Arabia.",
  },
  seo: {
    title: "HPE / Aruba | Infrastructure & Hardware | OVEEQ Saudi Arabia",
    description: "Campus switching, Wi-Fi and network access control from HPE Aruba Networking, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
