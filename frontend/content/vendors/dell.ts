import type { Vendor } from "../../lib/content/types";

/**
 * Dell. All copy is original OVEEQ wording grounded in the facts on the Dell page.
 * TODO(client): confirm every line marked below. No partner level is claimed anywhere.
 * TODO(client): confirm the wording about our Dell activity (intro paragraph) and the "Local market knowledge" card.
 * TODO(client): confirm the NCA wording on the "A Saudi-focused approach" card before launch.
 * TODO(client): check each featured product against Dell's official product page before launch (names and specs supplied by the client).
 * TODO(client): confirm the licence for the product and category photos, and Dell's brand and logo usage guidelines.
 * TODO(client): the Dell headline was shortened from "Servers, storage and end-user computing" to stay within 3 lines; please approve.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const dell: Vendor = {
  slug: "dell",
  category: "infrastructure",
  order: 1,
  name: "Dell",
  logo: {
    src: "/assets/logos/partners/dell.svg",
    alt: "Dell Technologies",
    treatment: "white",
  },
  theme: {
    accent: "#007db8",
    accentLight: "#4aa2da",
    deep: "#001f33",
    glow: "#3ea2df",
    tint: "#eff8ff",
    ink: "#0f75ab",
    inkOnDark: "#2991cd",
    btnFrom: "#057fba",
    btnTo: "#3d9ad4",
    onAccent: "#04060f",
  },
  hero: {
    eyebrow: "Infrastructure & Hardware",
    headline: {
      highlight: "Dell",
      after: "Servers, storage and devices",
    },
    paragraph: "Dell Technologies offers one of the broadest infrastructure portfolios available: PowerEdge servers, PowerStore and PowerScale storage, data protection and a full range of business laptops and desktops.",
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
    eyebrow: "Dell in Saudi Arabia",
    headline: "Dell, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support Dell platforms for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who specify, deploy and support Dell.",
      },
      {
        icon: "data-analytics",
        title: "Sized to your workloads",
        text: "Chosen around what you run today and how you will grow.",
      },
      {
        icon: "managed-it",
        title: "One accountable team",
        text: "The same team designs, deploys and supports it.",
      },
      {
        icon: "system-integration",
        title: "Vendor independent",
        text: "Dell is recommended only where it fits your design.",
      },
    ],
    image: {
      src: "/vendors/dell/intro-platforms.webp",
      alt: "Illustration of Dell servers, storage, a laptop and a monitor connected to the cloud",
    },
    pills: [],
  },
  productFamilies: [
    {
      slug: "storage",
      title: "Storage",
      text: "PowerStore and PowerScale storage for block, file and unstructured data, sized to the capacity and performance your applications need.",
      icon: "data-analytics",
      tags: ["Block, file and unstructured data", "Sized to capacity and growth", "Migration planning included"],
      image: {
        src: "/vendors/dell/storage-photo.webp",
        alt: "Rows of server and storage racks lit in blue in a data centre aisle",
        width: 1200,
        height: 900,
      },
    },
    {
      slug: "laptops-desktops-monitors",
      title: "Laptops, desktops and monitors",
      text: "Business laptops, desktops and monitors, configured and imaged to your standard and deployed to your users.",
      icon: "workstations",
      tags: ["Configured and imaged to your build", "Deployment to your teams", "Fleet refresh planning"],
      image: {
        src: "/vendors/dell/end-user-desk3.webp",
        alt: "Laptop and two monitors with a keyboard, mouse and headset on a desk",
        width: 1200,
        height: 900,
      },
    },
    {
      slug: "servers",
      title: "Servers",
      text: "PowerEdge rack, tower and modular servers for virtualisation, databases and line-of-business applications.",
      icon: "servers-storage",
      tags: [
        "Rack, tower and modular options",
        "Built for virtualisation and databases",
        "Specified around your workloads",
      ],
      image: {
        src: "/vendors/dell/servers-photo.webp",
        alt: "Close-up of a rack-mounted Dell server with a hexagon-pattern front bezel",
        width: 1200,
        height: 900,
      },
    },
    {
      slug: "data-protection",
      title: "Data protection",
      text: "Backup and recovery appliances that protect critical data and shorten the time it takes to get back to normal.",
      icon: "disaster-recovery",
      tags: ["Backup and recovery appliances", "Recovery targets agreed up front", "Tested, documented restores"],
      image: {
        src: "/vendors/dell/data-protection-photo.webp",
        alt: "Hands typing on a laptop beside a shield and padlock graphic labelled Data Protection",
        width: 1200,
        height: 900,
      },
    },
    {
      slug: "converged-hyperconverged",
      title: "Converged and hyperconverged",
      text: "Compute, storage and networking designed to work together, so capacity can be added in simple steps.",
      icon: "system-integration",
      tags: ["Compute and storage designed together", "Simpler scaling", "Fewer moving parts to manage"],
      image: {
        src: "/vendors/dell/converged-photo.webp",
        alt: "Row of tall server cabinets in a clean, brightly lit data centre",
        width: 1200,
        height: 900,
      },
    },
    {
      slug: "networking-security",
      title: "Networking and security",
      text: "Switching and security foundations that sit alongside the compute and storage layers of a Dell environment.",
      icon: "networking",
      tags: ["Data centre and campus switching", "Security built into the design", "Aligned with your wider network"],
      image: {
        src: "/vendors/dell/networking-photo.webp",
        alt: "Network of connected padlock icons, mostly blue with a few highlighted in red",
        width: 1200,
        height: 900,
      },
    },
  ],
  featuredPlatforms: {
    eyebrow: "Featured Dell products",
    headline: "Examples of what we",
    highlight: "supply.",
    paragraph: "A sample of the devices we specify. Ask us for current models and pricing.",
    items: [
      {
        kind: "Business laptop",
        name: "Dell Latitude 5520 Laptop",
        text: [
          "Intel Core i7-1185G7 vPro processor",
          "16GB (1x16GB) DDR4 non-ECC RAM",
          "M.2 1TB PCIe NVMe Class 40 solid state drive",
        ],
        image: {
          src: "/vendors/dell/product-latitude.webp",
          alt: "Dell Latitude 5520 laptop, front view",
          width: 1000,
          height: 1000,
        },
        topic: "Dell Latitude 5520 Laptop",
        verified: true,
      },
      {
        kind: "Business desktop",
        name: "Dell OptiPlex 7000 Desktop",
        text: [
          "12th Generation Intel Core i7-12700 (12 cores, 25MB cache, 20 threads, 2.1GHz to 4.9GHz, 65W)",
          "8GB (1x8GB) DDR4 non-ECC memory",
          "3.5 inch 1TB 7200rpm hard disk drive",
        ],
        image: {
          src: "/vendors/dell/product-optiplex.webp",
          alt: "Dell OptiPlex 7000 tower desktop",
          width: 1000,
          height: 1000,
        },
        topic: "Dell OptiPlex 7000 Desktop",
        verified: true,
      },
      {
        kind: "Monitor",
        name: "Dell E2220H Monitor",
        text: ["Screen type: active matrix TFT LCD", "Screen size: 21.5 in", "Brightness: 250 cd/m² (typical)"],
        image: {
          src: "/vendors/dell/product-e2220h.webp",
          alt: "Dell E2220H 21.5-inch monitor",
          width: 1000,
          height: 1000,
        },
        topic: "Dell E2220H Monitor",
        verified: true,
      },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Dell technology is only part of the answer. How it is chosen, deployed and supported matters just as much.",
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
    highlight: "Dell.",
    paragraph: "Every infrastructure project follows the same disciplined path, whichever brand fits best.",
    steps: [
      {
        number: 1,
        illustration: "assess",
        title: "Assess",
        text: "We review your current environment, workloads, growth plans and constraints before recommending anything.",
      },
      {
        number: 2,
        illustration: "specify",
        title: "Specify",
        text: "We size and specify the right platform, compare options across brands, and document the design.",
      },
      {
        number: 3,
        illustration: "deploy",
        title: "Deploy",
        text: "Installation, configuration, migration and testing, with minimal disruption and full documentation.",
      },
      {
        number: 4,
        illustration: "support",
        title: "Support",
        text: "Monitoring, firmware and lifecycle management, and a local team that answers when you call.",
      },
    ],
    note: "Whatever is specified, Dell is documented, tested and handed over with the same process we apply to every platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Dell.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for Dell projects?",
        answer: "We review your environment, workloads and growth plans, size and specify the right platform, then install, configure, migrate and test it with minimal disruption. We document it and support it with a local team.",
      },
      {
        question: "How do we choose the right Dell storage?",
        answer: "Our Dell storage work covers PowerStore and PowerScale for block, file and unstructured data. We size it to the capacity and performance your applications need, plan the migration and document why we recommend it.",
      },
      {
        question: "Can you supply and deploy laptops, desktops and monitors too?",
        answer: "Yes. We configure and image business laptops, desktops and monitors to your standard and deploy them to your users. We can also plan fleet refreshes with you.",
      },
      {
        question: "Can you help with servers and data protection as well?",
        answer: "Yes. We specify PowerEdge rack, tower and modular servers for virtualisation, databases and business applications, and backup and recovery appliances with recovery targets agreed up front and tested, documented restores.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers monitoring, firmware and lifecycle management, and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: {
    tag: "Considering Dell?",
    title: "Talk to our Dell specialists in Saudi Arabia.",
  },
  seo: {
    title: "Dell | Infrastructure & Hardware | OVEEQ Saudi Arabia",
    description: "Dell Technologies offers one of the broadest infrastructure portfolios available: PowerEdge servers, PowerStore and PowerScale storage, data protection and a full range of business laptops and desktops.",
  },
};
