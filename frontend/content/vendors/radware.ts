import type { Vendor } from "../../lib/content/types";

/**
 * Radware. All copy is original OVEEQ wording; product names were checked against the vendor's official website.
 * TODO(client): confirm the exact Radware partnership status and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check Radware's brand and logo usage guidelines.
 * TODO(client): confirm the product families and platform names (checked against radware.com: Alteon, Cloud DDoS Protection Service, AppWall, Cloud WAF). No models are listed.
 * TODO(client): the "Monitoring" family has no verified Radware product name, so its tags are descriptive only; supply the product name or remove the family.
 * TODO(client): confirm that OVEEQ offers all four families, the NCA wording and the vendor-independence claim.
 * TODO(client): supply the images listed in docs/vendor-assets-checklist.md and confirm the licence. Until then placeholder panels are shown.
 * TODO(client): re-checked against radware.com on 2026-12-08: Cloud DDoS Protection Service, DefensePro X, Alteon, Cloud WAF, Bot Manager, API Security and Kubernetes WAAP. AppWall was not on the page and was replaced by Cloud WAF.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const radware: Vendor = {
  slug: "radware",
  category: "infrastructure",
  order: 7,
  name: "Radware",
  logo: {
    src: "/assets/logos/partners/radware.png",
    darkSrc: "/assets/logos/partners/radware-on-dark.png",
    alt: "Radware",
    treatment: "original",
  },
  theme: {
    accent: "#f9af3f",
    accentLight: "#fed7a5",
    deep: "#2b1800",
    glow: "#f9af3f",
    tint: "#fef5ea",
    ink: "#966309",
    inkOnDark: "#f9af3f",
    btnFrom: "#f9af3f",
    btnTo: "#ffd59f",
    onAccent: "#04060f",
  },
  hero: {
    eyebrow: "Infrastructure & Hardware",
    headline: {
      highlight: "Radware",
      after: "Availability and DDoS protection",
    },
    paragraph: "Radware helps keep business applications available and protected, with application delivery, DDoS protection and web application security.",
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
    eyebrow: "Radware in Saudi Arabia",
    headline: "Radware, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support Radware application delivery and protection for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who specify, deploy and support Radware.",
      },
      {
        icon: "data-analytics",
        title: "Sized to your applications",
        text: "Designed around your traffic, services and risk.",
      },
      {
        icon: "managed-it",
        title: "One accountable team",
        text: "The same team designs, deploys and supports it.",
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Radware is recommended only where it fits your design.",
      },
    ],
    image: {
      src: "/vendors/radware/intro.webp",
      alt: "Illustration of an application delivery controller and a shield blocking attack traffic",
    },
    pills: [],
  },
  productFamilies: [
    {
      slug: "application-delivery",
      title: "Application delivery",
      text: "Spread traffic across your application servers and keep services fast, available and easy to scale.",
      icon: "networking",
      tags: ["Alteon", "Physical, virtual and cloud", "Load balancing"],
      image: {
        src: "/vendors/radware/families/application-delivery.webp",
        alt: "Application delivery controller in front of several servers",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "ddos-protection",
      title: "DDoS protection",
      text: "Defend against attacks that try to knock services offline, in the cloud, on site or both.",
      icon: "security-appliances",
      tags: ["Cloud DDoS Protection Service", "DefensePro X", "Hybrid"],
      image: {
        src: "/vendors/radware/families/ddos-protection.webp",
        alt: "Shield blocking a flood of attack traffic",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "web-application-security",
      title: "Web application security",
      text: "Protect web applications and APIs from common attacks, with a web application firewall tuned to your services.",
      icon: "cyber-software",
      tags: ["Cloud WAF", "API Security", "Bot Manager"],
      image: {
        src: "/vendors/radware/families/web-application-security.webp",
        alt: "Web application firewall in front of web applications",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "monitoring",
      title: "Monitoring",
      text: "See traffic and attack activity so you can spot problems early and report on them clearly.",
      icon: "security-ops",
      tags: ["Attack visibility", "Traffic reporting", "Alerts"],
      image: {
        src: "/vendors/radware/families/monitoring.webp",
        alt: "Dashboard showing traffic and attack activity",
        width: 800,
        height: 600,
      },
    },
  ],
  featuredPlatforms: {
    eyebrow: "Featured Radware platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the Radware platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Application delivery",
        name: "Alteon",
        text: ["Application delivery controller for physical, virtual and cloud"],
        image: {
          art: "loadbalancer",
        },
        topic: "Radware Alteon",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "DDoS protection",
        name: "Cloud DDoS Protection Service",
        text: ["On-demand, hybrid and always-on protection"],
        image: {
          art: "ddos",
        },
        topic: "Radware Cloud DDoS Protection Service",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Web application firewall",
        name: "Cloud WAF",
        text: ["Cloud web application firewall for applications and APIs"],
        image: {
          art: "firewall",
        },
        topic: "Radware Cloud WAF",
        cta: "Talk to us",
        verified: true,
      },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Radware technology is only part of the answer. How it is chosen, deployed and supported matters just as much.",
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
    highlight: "Radware.",
    paragraph: "Every infrastructure project follows the same disciplined path, whichever brand fits best.",
    steps: [
      {
        number: 1,
        illustration: "assess",
        title: "Assess",
        text: "We review your applications, traffic, availability needs and attack exposure before recommending anything.",
      },
      {
        number: 2,
        illustration: "specify",
        title: "Specify",
        text: "We size the delivery and protection design, compare options across brands, and document it.",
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
    note: "Whatever is specified, Radware is documented, tested and handed over with the same process we apply to every platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Radware.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for Radware projects?",
        answer: "We size the delivery and protection design, install and configure it, and manage the cut-over with minimal disruption. We document it and support it afterwards.",
      },
      {
        question: "What is the difference between delivery and DDoS protection?",
        answer: "Application delivery, with Alteon, spreads traffic across your servers so services stay fast and available. DDoS protection defends against attacks that try to knock services offline. Some designs need both, and we size each part.",
      },
      {
        question: "Can you protect our web applications and APIs too?",
        answer: "Radware's Cloud WAF and API Security protect web applications and APIs from common attacks. We tune the web application firewall to your services as part of the project.",
      },
      {
        question: "What do you look at before recommending Radware?",
        answer: "We review your applications, traffic, availability needs and attack exposure before recommending anything. We then compare options across brands, so Radware is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers monitoring, software and lifecycle management, and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: {
    tag: "Considering Radware?",
    title: "Talk to our Radware specialists in Saudi Arabia.",
  },
  seo: {
    title: "Radware | Infrastructure & Hardware | OVEEQ Saudi Arabia",
    description: "Application delivery, DDoS protection and web application security from Radware, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
