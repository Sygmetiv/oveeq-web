import type { Service } from "@/lib/content/types";
import { systemIntegrationDeploy } from "./digital-content";
import { systemIntegrationDs } from "./ds-content";

/**
 * System Integration (Digital Solutions).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): approve the use cases, capabilities, architecture and adoption steps, and confirm the platforms in `integrations` are ones you work with.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const systemIntegration: Service = {
  slug: "system-integration",
  pillarSlug: "digital-solutions",
  order: 5,
  name: "System Integration",
  legacyId: "svc-system-integration",
  icon: "system-integration",
  art: "system-integration",
  summary: "ERP integrations, API development, middleware configuration, and legacy system bridging, connecting your platforms as one system.",
  hero: {
    eyebrow: "Digital Solutions",
    headline: { before: "Your platforms,", highlight: "connected as one system." },
    paragraph: "ERP integrations, API development, middleware configuration and bridges to legacy systems, so applications share data instead of each keeping its own copy.",
    stats: [
      { value: "3", label: "Use cases" },
      { value: "6", label: "Capabilities" },
      { value: "4", label: "Adoption steps" },
    ],
  },
  deploy: systemIntegrationDeploy,
  ds: systemIntegrationDs,
  relatedVendors: ["red-hat", "microsoft", "vmware"],
  blocks: {
    kind: "digital",
    useCases: [
      {
        title: "Connecting ERP to everything else",
        story: "Orders are typed into one system and again into another. We link your ERP to the tools around it so data moves once and stays consistent.",
        chips: ["ERP integration", "Workflows", "One entry"],
      },
      {
        title: "Bridging a legacy system",
        story: "An old system still holds important data and nobody wants to replace it yet. We build a bridge so newer tools can use it safely.",
        chips: ["Legacy bridging", "Data mapping", "Gradual change"],
      },
      {
        title: "Building an API",
        story: "An outside company or app needs access to your data. We design and build an API with clear rules for who may use it and how.",
        chips: ["API development", "Access rules", "Documentation"],
      },
    ],
    architecture: {
      inputs: ["ERP", "CRM and sales tools", "Legacy systems", "Web and mobile apps"],
      platform: "Integration layer: APIs and middleware",
      outputs: ["Shared data", "Automated workflows", "Single reporting source"],
    },
    capabilities: [
      {
        title: "ERP integration",
        text: "Your ERP connected to finance, sales, stock and other tools, so they use the same records.",
      },
      {
        title: "API development",
        text: "Interfaces designed and built with clear documentation and access rules.",
      },
      {
        title: "Middleware configuration",
        text: "Middleware set up to move and transform data reliably between systems.",
      },
      {
        title: "Legacy system bridging",
        text: "Older systems connected to newer ones without rewriting them.",
      },
      {
        title: "Monitoring and error handling",
        text: "Failed messages are caught, recorded and shown, so problems are visible.",
      },
      {
        title: "Documentation",
        text: "Every connection described, so the next person can understand and change it.",
      },
    ],
    integrations: ["Red Hat middleware", "Microsoft integration services", "VMware platforms", "REST APIs", "Message queues", "Databases"],
    adoptionPath: [
      {
        title: "Map",
        text: "We list your systems, the data in them and how data moves today.",
      },
      {
        title: "Design",
        text: "We design the connections, the data rules and how errors are handled.",
      },
      { title: "Build", text: "We build and test each integration with your team." },
      {
        title: "Hand over",
        text: "We document it, show your team how to monitor it and agree support.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "Do we need to replace our old systems?",
        answer: "Often not. We can connect them to newer tools and leave replacement for when it suits you.",
      },
      {
        question: "What is middleware?",
        answer: "Software that sits between systems and moves data from one to another, changing its format on the way.",
      },
      {
        question: "How do you test integrations?",
        answer: "We test each connection with sample and real data in a safe environment before it goes live.",
      },
      {
        question: "Who looks after the integrations afterwards?",
        answer: "We document everything and train your team. If you prefer, our Managed IT Support service can monitor them.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Systems that do not talk to each other?", title: "Tell us which systems need to connect and we will map how.", button: "Explore options" },
  seo: {
    title: "System Integration | Digital Solutions | OVEEQ Saudi Arabia",
    description: "ERP integrations, API development, middleware configuration, and legacy system bridging, connecting your platforms as one system. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
