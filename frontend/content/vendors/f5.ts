import type { Vendor } from "../../lib/content/types";

/**
 * F5. All copy is original OVEEQ wording; product names were checked against the vendor's official website.
 * TODO(client): confirm the exact F5 partnership status and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check F5's brand and logo usage guidelines.
 * TODO(client): confirm the product families and platform names (checked against f5.com: BIG-IP, F5 WAF for BIG-IP, NGINX, Distributed Cloud Services). BIG-IP Advanced WAF is now marketed as F5 WAF for BIG-IP; no models or BIG-IP Next versions are listed.
 * TODO(client): confirm that OVEEQ offers all four families, the NCA wording and the vendor-independence claim.
 * TODO(client): supply the images listed in docs/vendor-assets-checklist.md and confirm the licence. Until then placeholder panels are shown.
 * TODO(client): re-checked against f5.com on 2026-12-08: BIG-IP, NGINX One, Distributed Cloud Services, WAF, API Security, bot management, SSL orchestration and DNS are current. The site now leads with the F5 Application Delivery and Security Platform and AI security products (AI Gateway, AI Guardrails); they are not added because they go beyond the lines OVEEQ describes. BIG-IP Next, rSeries and VELOS were not named on the pages read.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const f5: Vendor = {
  slug: "f5",
  category: "infrastructure",
  order: 8,
  name: "F5",
  logo: {
    src: "/assets/logos/partners/f5.svg",
    darkSrc: "/assets/logos/partners/f5-on-dark.png",
    alt: "F5",
    treatment: "original",
  },
  theme: {
    accent: "#e21d38",
    accentLight: "#fd686a",
    deep: "#3e0007",
    glow: "#fe545b",
    tint: "#fff4f3",
    ink: "#db0d32",
    inkOnDark: "#fa3d4b",
    btnFrom: "#e8263d",
    btnTo: "#fd5d61",
    onAccent: "#04060f",
  },
  hero: {
    eyebrow: "Infrastructure & Hardware",
    headline: {
      highlight: "F5",
      after: "Application delivery and security",
    },
    paragraph: "F5 helps deliver and protect applications wherever they run, with BIG-IP, NGINX and cloud services for traffic management and security.",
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
    eyebrow: "F5 in Saudi Arabia",
    headline: "F5, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support F5 application delivery and security for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who specify, deploy and support F5.",
      },
      {
        icon: "data-analytics",
        title: "Sized to your applications",
        text: "Designed around your traffic, apps and where they run.",
      },
      {
        icon: "managed-it",
        title: "One accountable team",
        text: "The same team designs, deploys and supports it.",
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "F5 is recommended only where it fits your design.",
      },
    ],
    image: {
      src: "/vendors/f5/intro.webp",
      alt: "Illustration of application traffic passing through a delivery and security layer",
    },
    pills: [],
  },
  productFamilies: [
    {
      slug: "big-ip-traffic-management",
      title: "BIG-IP traffic management",
      text: "Manage and balance application traffic so services stay fast and available, in the data centre or the cloud.",
      icon: "networking",
      tags: ["BIG-IP", "Load balancing", "Hardware and virtual"],
      image: {
        src: "/vendors/f5/families/big-ip-traffic-management.webp",
        alt: "Application traffic being balanced across servers",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "application-security",
      title: "Application security",
      text: "Protect web applications and APIs from common attacks, with policies that follow the application.",
      icon: "security-appliances",
      tags: ["Web application firewall", "API Security", "Bot management"],
      image: {
        src: "/vendors/f5/families/application-security.webp",
        alt: "Shield protecting web applications and APIs",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "nginx",
      title: "NGINX",
      text: "Lightweight load balancing, reverse proxy and API gateway for modern and containerised applications.",
      icon: "cloud-services",
      tags: ["NGINX One", "API gateway", "Kubernetes"],
      image: {
        src: "/vendors/f5/families/nginx.webp",
        alt: "Containerised applications behind a reverse proxy",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "multi-cloud-delivery",
      title: "Multi-cloud delivery",
      text: "Deliver and secure applications across data centres and public clouds with one consistent approach.",
      icon: "system-integration",
      tags: ["Distributed Cloud Services", "Multi-cloud", "Consistent policy"],
      image: {
        src: "/vendors/f5/families/multi-cloud-delivery.webp",
        alt: "Applications running across several clouds and data centres",
        width: 800,
        height: 600,
      },
    },
  ],
  // REMOVED featured platform (kept for later, exactly 3 are shown): F5 WAF for BIG-IP (Web application firewall): Web application and API protection on BIG-IP
  featuredPlatforms: {
    eyebrow: "Featured F5 platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the F5 platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Application delivery",
        name: "BIG-IP",
        text: ["Traffic management and application delivery on hardware and virtual platforms"],
        image: {
          art: "loadbalancer",
        },
        topic: "F5 BIG-IP",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Modern applications",
        name: "NGINX",
        text: ["Load balancer, reverse proxy and API gateway"],
        image: {
          art: "nginx",
        },
        topic: "F5 NGINX",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Cloud services",
        name: "Distributed Cloud Services",
        text: ["SaaS platform for application security and multi-cloud delivery"],
        image: {
          art: "cloudservices",
        },
        topic: "F5 Distributed Cloud Services",
        cta: "Talk to us",
        verified: true,
      },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "F5 technology is only part of the answer. How it is chosen, deployed and supported matters just as much.",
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
    highlight: "F5.",
    paragraph: "Every infrastructure project follows the same disciplined path, whichever brand fits best.",
    steps: [
      {
        number: 1,
        illustration: "assess",
        title: "Assess",
        text: "We review your applications, traffic, hosting model and security needs before recommending anything.",
      },
      {
        number: 2,
        illustration: "specify",
        title: "Specify",
        text: "We size the delivery and security design, compare options across brands, and document it.",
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
    note: "Whatever is specified, F5 is documented, tested and handed over with the same process we apply to every platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about F5.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for F5 projects?",
        answer: "We size the delivery and security design, install and configure it, and manage the cut-over with minimal disruption. We document it and support it afterwards.",
      },
      {
        question: "When do we choose BIG-IP and when NGINX?",
        answer: "BIG-IP manages and balances application traffic in the data centre or the cloud. NGINX is lightweight load balancing, reverse proxy and API gateway for modern and containerised applications. We choose against how your applications are built.",
      },
      {
        question: "Can F5 cover applications across data centres and clouds?",
        answer: "F5 Distributed Cloud Services delivers and secures applications across data centres and public clouds with one consistent approach. We check whether you need it or whether a single site is enough.",
      },
      {
        question: "What do you look at before recommending F5?",
        answer: "We review your applications, traffic, hosting model and security needs before recommending anything. We then compare options across brands, so F5 is recommended only where it fits.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers monitoring, software and lifecycle management, and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: {
    tag: "Considering F5?",
    title: "Talk to our F5 specialists in Saudi Arabia.",
  },
  seo: {
    title: "F5 | Infrastructure & Hardware | OVEEQ Saudi Arabia",
    description: "BIG-IP, NGINX and application security from F5, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
