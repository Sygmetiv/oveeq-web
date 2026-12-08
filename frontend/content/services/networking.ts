import type { Service } from "@/lib/content/types";

/**
 * Networking Equipment (Hardware & Infrastructure).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the specification rows, sizing questions, environments and delivery steps match how OVEEQ works.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const networking: Service = {
  slug: "networking",
  pillarSlug: "hardware-infrastructure",
  order: 2,
  name: "Networking Equipment",
  legacyId: "svc-networking",
  icon: "networking",
  art: "networking",
  summary: "Managed switches, routers, wireless access points, and SD-WAN solutions for offices, campuses, and multi-site organisations.",
  hero: {
    eyebrow: "Hardware & Infrastructure",
    headline: { before: "Networks that stay", highlight: "simple to run." },
    paragraph: "Managed switching, routing, wireless and SD-WAN for offices, campuses and multi-site organisations, designed so the network is easy to understand and easy to grow.",
    stats: [
      { value: "6", label: "Specification areas" },
      { value: "4", label: "Delivery steps" },
      { value: "3", label: "Related brands" },
    ],
  },
  relatedVendors: ["cisco", "hpe-aruba", "kemp"],
  blocks: {
    kind: "hardware",
    code: "HW-02",
    appliesTo: ["Office and campus networks", "Multi-site organisations", "Wireless coverage", "Branch connectivity"],
    specs: [
      {
        item: "Switching",
        look: "Port counts, speeds and power for the devices that connect, with spare capacity for growth.",
        options: ["Access switches", "Core switches", "PoE"],
      },
      {
        item: "Routing and WAN",
        look: "How sites connect to each other and to the internet, and what happens if a link fails.",
        options: ["Routers", "SD-WAN", "Redundant links"],
      },
      {
        item: "Wireless",
        look: "Coverage, capacity and roaming across floors, buildings and outdoor areas.",
        options: ["Access points", "Controllers", "Wi-Fi 6"],
      },
      {
        item: "Segmentation",
        look: "How traffic is kept apart between staff, guests, devices and servers.",
        options: ["VLANs", "Guest network", "Access policies"],
      },
      {
        item: "Management and visibility",
        look: "How the network is configured, monitored and documented.",
        options: ["Central management", "Monitoring", "Configuration backup"],
      },
      {
        item: "Cabling and uplinks",
        look: "The links between switches and floors, matched to the speeds the design needs.",
        options: ["Copper", "Fibre", "Patching"],
      },
    ],
    sizingQuestions: [
      "How many people and devices will connect, and how will that number change?",
      "Which areas need wireless coverage, and what do people do on it?",
      "Which sites must connect to each other, and over what kind of links?",
      "What must keep working if a switch or link fails?",
      "How should staff, guest and device traffic be kept apart?",
      "Who manages the network day to day, and with which tools?",
    ],
    environments: [
      {
        title: "Single office",
        text: "One floor or building with a small number of switches and wireless access points.",
      },
      {
        title: "Campus or large building",
        text: "Several buildings or floors joined by a core, with wireless covering open and enclosed spaces.",
      },
      {
        title: "Multi-site organisation",
        text: "A head office and branches connected by managed links and administered from one place.",
      },
    ],
    deliveryPath: [
      {
        title: "Discover",
        text: "We walk the sites or review plans, and map today's devices, links and pain points.",
      },
      {
        title: "Design",
        text: "We draw the topology and port plan, and list the equipment and cabling it needs.",
      },
      {
        title: "Deploy",
        text: "We install, configure and test switching, routing and wireless, site by site.",
      },
      {
        title: "Support",
        text: "We hand over diagrams and configuration records, and help with changes and growth.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "Do we need SD-WAN for our branches?",
        answer: "Not always. It helps when many sites share links and you want central control over traffic. For a few simple sites, ordinary managed routing can be enough. We look at your sites before suggesting either.",
      },
      {
        question: "Can you improve the Wi-Fi we already have?",
        answer: "Often yes. We start by surveying coverage and usage, then recommend changes, which may be as small as moving access points or as large as replacing the system.",
      },
      {
        question: "Will new equipment work with our existing network?",
        answer: "In most cases, yes. We check compatibility and plan the changeover so your current network keeps running while new parts are added.",
      },
      {
        question: "Which brands do you work with?",
        answer: "Several. We choose between networking brands on fit, and you can read about the ones we know on our technology pages.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Planning a network refresh?", title: "Describe your sites and we will propose a design you can read at a glance.", button: "Get a quote" },
  seo: {
    title: "Networking Equipment | Hardware & Infrastructure | OVEEQ Saudi Arabia",
    description: "Managed switches, routers, wireless access points, and SD-WAN solutions for offices, campuses, and multi-site organisations. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
