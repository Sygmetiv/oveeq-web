import { digitalHub } from "./digital-hub";
import { proHub } from "./pro-hub";
import type { ServicePillar } from "@/lib/content/types";

/**
 * The three Services pillars (category templates). Colours are hex values read from the site CSS
 * (styles/pages/home.css, services.css, technology-shared.css): navy #04060f / #171447, brand blue #0066ff / #0055ee,
 * pale blues #80b3ff / #d5e6ff, gold #d6a374, headline gradient #0055ee to #8C35D6. `deriveTheme` fills in the rest.
 * Light accents (cyan, gold, pale blue on light) are decoration only: text uses `colors.decorText` or the derived ink.
 *
 * TODO(client): approve the hero wording, the technology brands shown on each pillar page, and the call-to-action wording.
 * TODO(client): confirm the photo licences for the three pillar images (they are the images the old Services page already used).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): approve every Professional pillar FAQ answer before `blocks.faq.verified` is set to true.
 * TODO(client): confirm which Infrastructure brands appear on the Hardware pillar page (all 10 are listed for now).
 * `blocks` (template-specific content) is added in the phase that builds each template (Hardware and Professional: done).
 */
export const PILLARS: ServicePillar[] = [
  {
    slug: "hardware-infrastructure",
    order: 1,
    name: "Hardware & Infrastructure",
    template: "hardware",
    hubId: "hardware",
    // "Showroom": soft blue-tinted surfaces, brand blue with a cyan secondary
    theme: { accent: "#0055ee", accentLight: "#3385ff", deep: "#0b1f4a", glow: "#22b8e6", tint: "#eef5ff", ink: "#0050d8", inkOnDark: "#80b3ff", btnFrom: "#0055ee", btnTo: "#0046c4" },
    colors: { surface: "#f4f8ff", surfaceAlt: "#ffffff", line: "#c9d6e6", decor: "#22b8e6", decorText: "#0050d8" },
    icon: "servers-storage",
    art: "rack-elevation",
    image: {
      src: "/assets/images/pillar-hardware-infrastructure.jpg",
      alt: "Illustration of a nationwide 5G network of towers and infrastructure connecting a smart city, representing OVEEQ's hardware and infrastructure services",
    },
    summary:
      "The right hardware is the foundation your entire operation runs on. We source, specify, and supply infrastructure built to perform under real-world conditions, not just benchmarks.",
    hubCta: "Get a quote",
    hero: {
      eyebrow: "Hardware & Infrastructure",
      headline: { before: "The physical foundation of", highlight: "performance." },
      paragraph:
        "We source, specify and supply servers, networking, security, communication and power equipment for Saudi organisations, and we stay involved until it is racked, running and supported.",
      stats: [
        { value: "6", label: "Hardware services" },
        { value: "10", label: "Infrastructure brands" },
        { value: "4", label: "Delivery steps" },
      ],
    },
    cta: { tag: "Ready to specify?", title: "Tell us what you need and we will put a clear specification in front of you.", button: "Get a quote" },
    relatedVendors: ["dell", "cisco", "hpe-aruba", "synology", "exagrid", "kemp", "radware", "f5", "schneider-electric", "panduit"],
    blocks: {
      kind: "hardware",
      rackIndex: {
        label: "Rack elevation index",
        title: "Six bays, one specification",
        paragraph: "Every kind of equipment we supply has a place in the rack. Choose a bay to open its specification.",
        bays: [
          { serviceSlug: "servers-storage", bay: "U42–U36" },
          { serviceSlug: "networking", bay: "U35–U29" },
          { serviceSlug: "security-appliances", bay: "U28–U22" },
          { serviceSlug: "communication", bay: "U21–U15" },
          { serviceSlug: "workstations", bay: "U14–U08" },
          { serviceSlug: "power-dc", bay: "U07–U01" },
        ],
      },
      specify: {
        label: "How we supply",
        title: "Specify, source, supply",
        paragraph: "Three steps, kept separate so each one gets proper attention.",
        columns: [
          { title: "Specify", text: "We start from your workloads, sites and growth plans, and write down what the equipment must do before any model is chosen." },
          { title: "Source", text: "We compare suitable options across brands on fit, lifecycle and support, and source what meets the specification rather than what happens to be in stock." },
          { title: "Supply", text: "We deliver to your site, coordinate installation and hand over documentation, so your team knows exactly what has been installed." },
        ],
      },
      path: {
        label: "Delivery path",
        title: "From requirement to rack",
        paragraph: "The same four steps run through every hardware project, from a single switch to a full server room.",
        steps: [
          { title: "Discover", text: "We record what you run today, where it runs and what is changing, and agree what the new equipment has to do." },
          { title: "Design", text: "We turn the requirement into a bill of materials and a rack and cable layout you can review before anything is ordered." },
          { title: "Deploy", text: "We stage, install and connect the equipment, and test it against the specification." },
          { title: "Support", text: "We hand over documentation and stay available for questions, changes and lifecycle planning." },
        ],
      },
      technology: {
        label: "Technology we work with",
        title: "Brands we specify from",
        paragraph: "Infrastructure brands we know well. We choose between them on merit, project by project.",
      },
    },
    seo: {
      title: "Hardware & Infrastructure Services in Saudi Arabia | OVEEQ",
      description:
        "Servers and storage, networking, security appliances, communication systems, workstations and data centre power from OVEEQ Technologies, Riyadh, Saudi Arabia.",
    },
  },
  {
    slug: "professional-services",
    order: 2,
    name: "Professional Services",
    template: "professional",
    hubId: "professional",
    // "Journey": OVEEQ blue on deep navy, pale-blue surfaces and a cyan second colour (white on the button blue reaches 4.5:1). One place to recolour the whole category.
    theme: { accent: "#0066ff", accentLight: "#3d8bff", deep: "#050a22", glow: "#22b8e6", tint: "#eef4ff", ink: "#0050d8", inkOnDark: "#8fbcff", btnFrom: "#0066ff", btnTo: "#0050d8", artAccent: "#22b8e6" },
    colors: { surface: "#f3f7ff", surfaceAlt: "#ffffff", line: "#c9d6e6", decor: "#22b8e6", decorText: "#0050d8" },
    icon: "managed-it",
    art: "compass-roadmap",
    image: {
      src: "/assets/images/pillar-professional-services-v2.jpg",
      alt: "Two OVEEQ professionals reviewing a laptop together in a data centre aisle, representing our hands-on professional services engagements",
    },
    summary:
      "Technology alone is never enough. It has to be deployed correctly, secured properly, and supported consistently. Our professional services team brings the knowledge and discipline to make that happen.",
    hubCta: "Speak to our team",
    hero: {
      eyebrow: "Professional Services",
      headline: { before: "Expertise delivered.", highlight: "End to end." },
      paragraph:
        "Technology has to be deployed correctly, secured properly and supported consistently. Our professional services team brings the knowledge and discipline to do that alongside yours.",
      stats: [
        { value: "6", label: "Professional services" },
        { value: "4", label: "Engagement phases" },
        { value: "3", label: "Ways to work with us" },
      ],
    },
    cta: { tag: "Where would you like to start?", title: "Talk to our team about what you are planning and we will suggest the first step.", button: "Speak to our team" },
    // TODO(client): the Professional Services pillar page has no technology section in this design
    relatedVendors: [],
    blocks: {
      kind: "professional",
      lineup: {
        label: "Service lineup",
        title: "Six services, one way of working",
        paragraph: "Each service stands on its own, and they fit together when you need more than one.",
      },
      engagement: {
        label: "How an engagement runs",
        title: "You and OVEEQ, phase by phase",
        paragraph: "A clear split of who does what at each stage, so nothing waits on an assumption.",
        phases: [
          { title: "Discover", you: ["Share what you run today and what is changing", "Name the people who know the systems"], oveeq: ["Review the environment and ask questions", "Write down what we found and what we assume"] },
          { title: "Design", you: ["Review the proposed approach", "Confirm priorities and constraints"], oveeq: ["Shape the approach and the plan", "Agree scope and responsibilities with you"] },
          { title: "Deliver", you: ["Make people and access available", "Approve changes at the points we agreed"], oveeq: ["Carry out the work in the agreed order", "Keep you informed as each step completes"] },
          { title: "Support", you: ["Take ownership of what was delivered", "Tell us what to adjust"], oveeq: ["Hand over documents and explain them", "Stay available for questions and follow-up"] },
        ],
      },
      engagementModels: {
        label: "Ways to work with us",
        title: "Pick the arrangement that suits the work",
        paragraph: "Three common arrangements. Which one fits depends on the work, and we agree it with you.",
        models: [
          { title: "Project", text: "A defined piece of work with a clear scope and a handover at the end." },
          { title: "Managed", text: "An ongoing arrangement in which we look after an area of your IT on a regular basis." },
          { title: "On demand", text: "Help when you need it, for a question, a review or an urgent job, without a standing arrangement." },
        ],
      },
      faq: {
        items: [
          { question: "Do I have to use all six services together?", answer: "No. Each service stands on its own. Many organisations begin with one and add others later." },
          { question: "Who do we work with day to day?", answer: "You will have a named contact on our side, and we agree how often to meet at the start of each engagement." },
          { question: "Can you work alongside our own IT team?", answer: "Yes. Most engagements involve your team, and we plan the work so that knowledge stays with you." },
          { question: "How do we get started?", answer: "Tell us what you are planning or what concerns you. We will talk it through and suggest a sensible first step." },
        ],
        verified: false,
      },
      hub: proHub,
    },
    seo: {
      title: "Professional IT & Cybersecurity Services in Saudi Arabia | OVEEQ",
      description:
        "IT infrastructure deployment, cybersecurity consulting and NCA-aligned reviews, cloud migration, managed IT support, disaster recovery and security operations from OVEEQ Technologies, Riyadh.",
    },
  },
  {
    slug: "digital-solutions",
    order: 3,
    name: "Digital Solutions",
    template: "digital",
    hubId: "digital",
    // "Platform workspace": deep ink navy, electric blue primary and a teal secondary (the glow). Not shared with the other two categories.
    theme: { accent: "#0a66ff", accentLight: "#4a9cff", deep: "#030a1a", glow: "#18d4c6", tint: "#f0f6fb", ink: "#0053d6", inkOnDark: "#7fe3da", btnFrom: "#0a66ff", btnTo: "#0050d6", artAccent: "#18d4c6", glowStrength: 36 },
    colors: { surface: "#f0f6fb", surfaceAlt: "#ffffff", line: "#cfdbe8", decor: "#18d4c6", decorText: "#0053d6" },
    icon: "cloud-services",
    art: "node-network",
    image: {
      src: "/assets/images/pillar-digital-solutions.jpg",
      alt: "A hand holding a phone with a glowing holographic message icon above a laptop, representing OVEEQ's digital solutions and connected platforms",
    },
    summary:
      "Software, platforms, and cloud services that turn your infrastructure into a competitive advantage, chosen for how well they fit your business.",
    hubCta: "Explore options",
    hero: {
      eyebrow: "Digital Solutions",
      headline: { before: "The intelligent layer that makes you", highlight: "faster." },
      paragraph:
        "Software, platforms and cloud services that turn your infrastructure into something your teams can build on, chosen for how well they fit your business rather than for a catalogue.",
      stats: [
        { value: "5", label: "Digital solutions" },
        { value: "10", label: "Platform brands" },
        { value: "4", label: "Adoption steps" },
      ],
    },
    cta: { tag: "Curious what would fit?", title: "Tell us how your teams work today and we will show you the options.", button: "Explore options" },
    relatedVendors: ["microsoft", "vmware", "veeam", "red-hat", "adobe", "acronis", "avaya", "ribbon", "veritas", "logitech"],
    // TODO(client): approve the section wording, the bento sizes and the map positions (x and y are 0 to 100).
    blocks: {
      kind: "digital",
      heads: {
        bento: { label: "Our solutions", title: "Five solutions, one connected platform", paragraph: "Each one stands on its own. Together they share data, sign-in and security, so your teams work in one environment." },
        map: { label: "How they connect", title: "Every solution plugs into the others", paragraph: "Choose one to start. The connections are designed in from the beginning, so adding the next one is straightforward." },
        value: { label: "What changes for you", title: "Less friction, more to build on" },
        platforms: { label: "Platforms we work with", title: "Brands we draw from", paragraph: "We choose between them on how well they fit your business, and we tell you plainly when a simpler option will do." },
      },
      bento: [
        { serviceSlug: "cloud-services", size: "wide" },
        { serviceSlug: "cyber-software", size: "tall" },
        { serviceSlug: "collaboration", size: "square" },
        { serviceSlug: "data-analytics", size: "wide" },
        { serviceSlug: "system-integration", size: "square" },
      ],
      map: {
        hubLabel: "Your business",
        nodes: [
          { serviceSlug: "cloud-services", x: 50, y: 10 },
          { serviceSlug: "cyber-software", x: 84, y: 38 },
          { serviceSlug: "collaboration", x: 72, y: 88 },
          { serviceSlug: "data-analytics", x: 28, y: 88 },
          { serviceSlug: "system-integration", x: 16, y: 38 },
        ],
      },
      valueCards: [
        { icon: "system-integration", title: "Systems that talk to each other", text: "Data moves between applications once, instead of being typed in again and again." },
        { icon: "data-shield", title: "Security built in", text: "Sign-in, access and protection are planned together with each platform, not added afterwards." },
        { icon: "data-analytics", title: "Decisions on firmer ground", text: "Reports draw on the same data your teams work with, so people are looking at the same numbers." },
      ],
      hub: digitalHub,
    },
    seo: {
      title: "Digital Solutions: Cloud, Security Software & Integration in Saudi Arabia | OVEEQ",
      description:
        "Cloud services, cybersecurity software, collaboration platforms, data analytics and AI platforms, and system integration from OVEEQ Technologies, Riyadh, Saudi Arabia.",
    },
  },
];
