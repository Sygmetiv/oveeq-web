import type { Vendor } from "../../lib/content/types";

/**
 * Cisco. All copy is original OVEEQ wording; no external assets. Illustrations are inline (VendorArt).
 * TODO(client): confirm the exact Cisco partnership status and wording before launch. No partner tier, specialisation, award or certification is claimed anywhere.
 * TODO(client): check Cisco's brand and logo usage guidelines for the hero logo and the logos visible in the intro image.
 * TODO(client): confirm the product families and platform names (checked against cisco.com: Catalyst, Meraki, Secure Firewall, Identity Services Engine, Duo, Webex, Secure Network Analytics).
 * TODO(client): Umbrella is in end-of-sale with Secure Access as its replacement (cisco.com), so only Secure Access is listed. TrustSec status could not be confirmed.
 * TODO(client): confirm that OVEEQ offers all five families, the NCA wording and the vendor-independence claim.
 * TODO(client): the five family photos are stock images supplied by the client; confirm the licence (the collaboration photo shows identifiable people).
 * TODO(client): re-checked against cisco.com on 2026-12-08: the site now groups the portfolio as Networking, Security, Observability and Collaboration, and features Smart Switches and Hybrid Mesh Firewall (added as tags). Meraki and Webex names were not on the home page and are kept from the earlier check.
 */
// TODO(i18n): Arabic text. Add an `ar` block here (same shape as the English text). Not translated yet.
export const cisco: Vendor = {
  slug: "cisco",
  category: "infrastructure",
  order: 2,
  name: "Cisco",
  logo: {
    src: "/assets/logos/partners/cisco.svg",
    alt: "Cisco",
    treatment: "original",
  },
  theme: {
    accent: "#1ba0d7",
    accentLight: "#5ec6fa",
    deep: "#002030",
    glow: "#24a5dc",
    tint: "#eef9ff",
    ink: "#0d77a1",
    inkOnDark: "#1ba0d7",
    btnFrom: "#1ba0d7",
    btnTo: "#4fbcf2",
    onAccent: "#04060f",
  },
  hero: {
    eyebrow: "Infrastructure & Hardware",
    headline: {
      before: "Cisco networks, built for",
      highlight: "Saudi Arabia.",
    },
    paragraph: "Switching, wireless, security and collaboration from the Cisco portfolio, specified and supported by our Riyadh team for Saudi organisations.",
    stats: [
      {
        value: "5",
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
    eyebrow: "Cisco in Saudi Arabia",
    headline: "Cisco, specified and supported",
    highlight: "in Saudi Arabia.",
    paragraph: "OVEEQ is based in Riyadh. We specify, deploy and support Cisco networks and security for Saudi organisations, as part of one vendor-independent design.",
    benefits: [
      {
        icon: "cyber-consulting",
        title: "Riyadh-based team",
        text: "Local engineers who specify, deploy and support Cisco.",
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
        text: "Cisco is recommended only where it fits your design.",
      },
    ],
    image: {
      src: "/vendors/cisco/intro-network.webp",
      alt: "Illustration of a Cisco network switch, a wireless access point and a security shield for switching, wireless and security",
    },
    pills: [],
  },
  productFamilies: [
    {
      slug: "switching-routing",
      title: "Switching and routing",
      text: "Wired networks sized to your sites, from a single branch to a multi-building campus. We design the switching and routing layer so it stays fast, secure and easy to grow.",
      icon: "networking",
      tags: ["Catalyst switching", "Smart Switches", "Meraki switches", "SD-WAN"],
      image: {
        src: "/vendors/cisco/families/switching.webp",
        alt: "Two engineers working on network cabling in a server rack",
        width: 800,
        height: 600,
      },
    },
    {
      slug: "wireless",
      title: "Wireless",
      text: "Reliable Wi-Fi planned around your floor plans and user density, managed from the cloud or on site.",
      icon: "cloud-services",
      tags: ["Catalyst wireless", "Meraki access points"],
      image: {
        src: "/vendors/cisco/families/wireless.webp",
        alt: "Wi-Fi signal icons and network connections over a city skyline",
        width: 684,
        height: 513,
      },
    },
    {
      slug: "network-security",
      title: "Network security",
      text: "Firewalls and secure access that protect your network edge, remote users and branch offices, with traffic visibility to spot threats early.",
      icon: "security-appliances",
      tags: ["Secure Firewall", "Hybrid Mesh Firewall", "Secure Access", "Secure Network Analytics"],
      image: {
        src: "/vendors/cisco/families/security.webp",
        alt: "Glowing padlock over a digital network, representing network security",
        width: 431,
        height: 323,
      },
    },
    {
      slug: "identity-access",
      title: "Identity and access",
      text: "Control who and what connects to your network, with policies that follow users and devices across sites.",
      icon: "cyber-consulting",
      tags: ["Identity Services Engine", "TrustSec", "Duo"],
      image: {
        src: "/vendors/cisco/families/identity.webp",
        alt: "Digital identity and access control concept",
        width: 447,
        height: 335,
      },
    },
    {
      slug: "collaboration",
      title: "Collaboration",
      text: "Meetings, calling and messaging that work the same from the office, home or a meeting room.",
      icon: "communication",
      tags: ["Webex Meetings", "Webex Calling", "Webex devices"],
      image: {
        src: "/vendors/cisco/families/collaboration.webp",
        alt: "Colleagues in a meeting room on a video call with remote participants",
        width: 1067,
        height: 800,
      },
    },
  ],
  featuredPlatforms: {
    eyebrow: "Featured Cisco platforms",
    headline: "Platforms we",
    highlight: "work with.",
    paragraph: "A sample of the Cisco platforms we specify. Tell us about your environment and we will recommend what fits.",
    items: [
      {
        kind: "Switching",
        name: "Catalyst switching",
        text: ["Campus and branch access, distribution and core"],
        image: {
          art: "switch",
        },
        topic: "Cisco Catalyst switching",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Cloud-managed networking",
        name: "Cisco Meraki",
        text: ["Switches, access points and security managed from one dashboard"],
        image: {
          art: "cloud",
        },
        topic: "Cisco Meraki",
        cta: "Talk to us",
        verified: true,
      },
      {
        kind: "Firewall",
        name: "Secure Firewall",
        text: ["Next-generation firewalling for sites and data centres"],
        image: {
          art: "firewall",
        },
        topic: "Cisco Secure Firewall",
        cta: "Talk to us",
        verified: true,
      },
    ],
  },
  whyUs: {
    eyebrow: "Why OVEEQ",
    headline: "Why work with us",
    highlight: "in Saudi Arabia.",
    paragraph: "Cisco technology is only part of the answer. How it is chosen, deployed and supported matters just as much.",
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
    highlight: "Cisco.",
    paragraph: "Every infrastructure project follows the same disciplined path, whichever brand fits best.",
    steps: [
      {
        number: 1,
        illustration: "assess",
        title: "Assess",
        text: "We review your sites, users, traffic and security needs before recommending anything.",
      },
      {
        number: 2,
        illustration: "specify",
        title: "Specify",
        text: "We size the switching, wireless and security design, compare options across brands, and document it.",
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
    note: "Whatever is specified, Cisco is documented, tested and handed over with the same process we apply to every platform.",
  },
  // TODO(client): confirm the OVEEQ service terms assumed in these answers (assessment, rollout, support after go-live) and approve the copy
  faq: {
    eyebrow: "Questions",
    headline: "Common questions",
    highlight: "about Cisco.",
    paragraph: "Plain answers to what customers usually ask first. Ask us if yours is not here.",
    items: [
      {
        question: "What does OVEEQ do for Cisco projects?",
        answer: "We assess your sites, users and security needs, specify the switching, wireless and security design, install and configure it, and support it afterwards. We recommend Cisco where it fits and tell you when another brand would serve you better.",
      },
      {
        question: "How do we choose between Catalyst and Meraki?",
        answer: "Both are part of our Cisco work. We compare them against your sites, your team and how you want to run the network, then document why we recommend one over the other.",
      },
      {
        question: "What should we prepare before a network project?",
        answer: "A list of your sites, user numbers and any equipment you plan to keep helps most. We review traffic and security needs during the assessment, so you do not need a finished design in advance.",
      },
      {
        question: "Can you cover wireless and collaboration as well as switching?",
        answer: "Yes. Our Cisco work covers switching and routing, wireless, network security, identity and access, and collaboration with Webex. We scope only the parts your environment needs.",
      },
      {
        question: "What does support look like after go-live?",
        answer: "Support covers monitoring, software and lifecycle management, and a local team that answers when you call. The exact scope is agreed with you before the project starts.",
      },
    ],
    verified: false,
  },
  cta: {
    tag: "Considering Cisco?",
    title: "Talk to our Cisco specialists in Saudi Arabia.",
  },
  seo: {
    title: "Cisco | Infrastructure & Hardware | OVEEQ Saudi Arabia",
    description: "Switching, wireless, security and collaboration from the Cisco portfolio, specified and supported by our Riyadh team for Saudi organisations.",
  },
};
