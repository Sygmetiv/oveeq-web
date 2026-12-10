import type { Vendor } from "../../lib/content/types";

/**
 * KEMP. All copy is original OVEEQ wording; product names were checked against the vendor's official website.
 * TODO(client): confirm the exact KEMP partnership status and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check KEMP's brand and logo usage guidelines (KEMP is now part of Progress, and its products are named Progress Kemp LoadMaster; the menu name "KEMP" is kept).
 * TODO(client): confirm the product families and platform names (checked against Progress Kemp documentation: LoadMaster, Web Application Firewall, GEO, hardware / virtual / cloud deployment). No model names are listed.
 * TODO(client): confirm that OVEEQ offers all four families, the NCA wording and the vendor-independence claim.
 * TODO(client): supply the images listed in docs/vendor-assets-checklist.md and confirm the licence. Until then placeholder panels are shown.
 * TODO(client): progress.com/kemp could not be fetched on 2026-12-08, so the names (LoadMaster, Web Application Firewall, GEO) are unchanged from the earlier check. Re-check against the Progress Kemp site and confirm the current product names (LoadMaster, Flowmon).
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const kemp: Vendor = {
  slug: "kemp",
  category: "infrastructure",
  order: 6,
  name: "KEMP",
  logo: {
    src: "/assets/logos/partners/kemp.png",
    darkSrc: "/assets/logos/partners/kemp-on-dark.png",
    alt: "KEMP",
    treatment: "original",
  },
  theme: {
    accent: "#5ce500",
    accentLight: "#8ffe67",
    deep: "#072400",
    glow: "#5ce500",
    tint: "#edfce9",
    ink: "#317f06",
    inkOnDark: "#5ce500",
    btnFrom: "#5ce500",
    btnTo: "#91ff6a",
    onAccent: "#04060f",
  },
  hero: {
    eyebrow: "Infrastructure & Hardware",
    headline: {
      highlight: "KEMP",
      after: "Load balancing made simple",
    },
    paragraph: "Progress Kemp LoadMaster spreads traffic across your application servers, keeping services available, secure and fast for users.",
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
    eyebrow: "KEMP in Saudi Arabia",
    headline: "KEMP, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support KEMP load balancing for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who specify, deploy and support KEMP.",
      },
      {
        icon: "data-analytics",
        title: "Sized to your applications",
        text: "Chosen around your traffic, services and growth.",
      },
      {
        icon: "managed-it",
        title: "One accountable team",
        text: "The same team designs, deploys and supports it.",
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "KEMP is recommended only where it fits your design.",
      },
    ],
    image: {
      src: "/vendors/kemp/intro.webp",
      alt: "Illustration of a load balancer distributing traffic across several servers",
    },
    pills: [],
  },
  productFamilies: [
    {
      slug: "load-balancing",
      title: "Load balancing",
      text: "Share traffic across your servers so applications stay available and responsive, with health checks that remove failed servers.",
      icon: "networking",
      tags: ["LoadMaster", "Health checks", "High availability"],
      image: {
        src: "/vendors/kemp/families/load-balancing.webp",
        alt: "Traffic being distributed across a group of servers",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "web-application-firewall",
      title: "Web application firewall",
      text: "Add protection in front of your web applications, with OWASP-based rules you switch on per service.",
      icon: "security-appliances",
      tags: ["OWASP Core Rule Set", "Custom rules", "Per-service protection"],
      image: {
        src: "/vendors/kemp/families/web-application-firewall.webp",
        alt: "Shield in front of web application servers",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "global-server-load-balancing",
      title: "Global server load balancing",
      text: "Send users to the best site, and keep services running if one location fails.",
      icon: "cloud-services",
      tags: ["GEO", "Multi-site", "Site failover"],
      image: {
        src: "/vendors/kemp/families/global-server-load-balancing.webp",
        alt: "Map with several connected sites",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "deployment-options",
      title: "Deployment options",
      text: "Run it as hardware, as a virtual machine or in the cloud, whichever matches your environment.",
      icon: "it-deployment",
      tags: ["Hardware", "Virtual", "Cloud"],
      image: {
        src: "/vendors/kemp/families/deployment-options.webp",
        alt: "Hardware appliance next to virtual and cloud deployment icons",
        width: 800,
        height: 600,
      },
    },
  ],
  featuredPlatforms: {
    eyebrow: "Featured KEMP platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the KEMP platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Load balancer",
        name: "LoadMaster",
        text: ["Hardware, virtual and cloud load balancers"],
        image: {
          art: "loadbalancer",
        },
        topic: "KEMP LoadMaster",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Security",
        name: "Web Application Firewall",
        text: ["OWASP-based protection, enabled per virtual service"],
        image: {
          art: "firewall",
        },
        topic: "KEMP Web Application Firewall",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Multi-site",
        name: "GEO",
        text: ["Global server load balancing across locations"],
        image: {
          art: "geo",
        },
        topic: "KEMP GEO",
        cta: "Talk to us",
        verified: true,
      },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "KEMP technology is only part of the answer. How it is chosen, deployed and supported matters just as much.",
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
    highlight: "KEMP.",
    paragraph: "Every infrastructure project follows the same disciplined path, whichever brand fits best.",
    steps: [
      {
        number: 1,
        illustration: "assess",
        title: "Assess",
        text: "We review your applications, traffic, availability needs and security requirements before recommending anything.",
      },
      {
        number: 2,
        illustration: "specify",
        title: "Specify",
        text: "We size the load balancing design, compare options across brands, and document it.",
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
        text: "Monitoring, software and lifecycle management, and a local team that answers when you call.",
      },
    ],
    note: "Whatever is specified, KEMP is documented, tested and handed over with the same process we apply to every platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about KEMP.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for KEMP projects?",
        answer: "We size the load balancing design to your applications, install and configure LoadMaster, and manage the cut-over with minimal disruption. We document it and support it afterwards.",
      },
      {
        question: "Do we need the firewall or global load balancing too?",
        answer: "Only if your design calls for it. The web application firewall adds OWASP-based protection per service, and GEO sends users to the best site and keeps services running if one location fails. We check which applications need either.",
      },
      {
        question: "Can KEMP run as hardware, virtual or in the cloud?",
        answer: "Yes. KEMP can run as hardware, as a virtual machine or in the cloud. We match the option to your environment and explain the trade-offs in plain language.",
      },
      {
        question: "What do you look at before recommending KEMP?",
        answer: "We review your applications, traffic, availability needs and security requirements before recommending anything. We then compare options across brands, so KEMP is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers monitoring, software and lifecycle management, and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: {
    tag: "Considering KEMP?",
    title: "Talk to our KEMP specialists in Saudi Arabia.",
  },
  seo: {
    title: "KEMP | Infrastructure & Hardware | OVEEQ Saudi Arabia",
    description: "Load balancing, web application firewall and global server load balancing from KEMP, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
