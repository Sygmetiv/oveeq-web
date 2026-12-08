import type { Service } from "@/lib/content/types";

/**
 * Workstations & End-User Devices (Hardware & Infrastructure).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the specification rows, sizing questions, environments and delivery steps match how OVEEQ works.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const workstations: Service = {
  slug: "workstations",
  pillarSlug: "hardware-infrastructure",
  order: 5,
  name: "Workstations & End-User Devices",
  legacyId: "svc-workstations",
  icon: "workstations",
  art: "workstations",
  summary: "Business-grade desktops, laptops, thin clients, and peripherals, specified for each role in your organisation.",
  hero: {
    eyebrow: "Hardware & Infrastructure",
    headline: { before: "The right device", highlight: "for every role." },
    paragraph: "Business-grade desktops, laptops, thin clients and peripherals, matched to each role and supplied as a consistent, supportable standard across your organisation.",
    stats: [
      { value: "6", label: "Specification areas" },
      { value: "4", label: "Delivery steps" },
      { value: "2", label: "Related brands" },
    ],
  },
  relatedVendors: ["dell", "logitech"],
  blocks: {
    kind: "hardware",
    code: "HW-05",
    appliesTo: ["Office staff", "Specialist and technical roles", "Shared and front-desk spaces", "Remote and mobile staff"],
    specs: [
      {
        item: "Role profiles",
        look: "How different roles use computers, so the device matches the work.",
        options: ["Office", "Power user", "Shared use"],
      },
      {
        item: "Form factor",
        look: "Desktop, laptop or thin client, depending on where and how people work.",
        options: ["Desktops", "Laptops", "Thin clients"],
      },
      {
        item: "Performance",
        look: "Processor, memory and graphics for the applications each role runs.",
        options: ["Standard", "Enhanced", "Graphics"],
      },
      {
        item: "Peripherals",
        look: "Monitors, docking stations, keyboards and accessories.",
        options: ["Monitors", "Docking stations", "Headsets"],
      },
      {
        item: "Security and management",
        look: "How devices are protected, enrolled and updated across the organisation.",
        options: ["Disk encryption", "Central management", "Standard image"],
      },
      {
        item: "Lifecycle",
        look: "How devices are delivered, supported and replaced over time.",
        options: ["Warranty term", "Refresh cycle", "Spares"],
      },
    ],
    sizingQuestions: [
      "How many people need a device, and what are their roles?",
      "Which applications does each role run?",
      "Who works from the office, who from home and who on the move?",
      "Do you prefer one standard model or a small range?",
      "How are devices set up and managed today?",
      "When do you expect to replace the current devices?",
    ],
    environments: [
      {
        title: "Standard office",
        text: "A common desktop or laptop for most staff, with a few higher-specification models.",
      },
      {
        title: "Shared and front-desk spaces",
        text: "Thin clients or robust devices that many people use, kept simple to manage and replace.",
      },
      {
        title: "Hybrid workforce",
        text: "Laptops and docking stations that move between home and office with the same standard setup.",
      },
    ],
    deliveryPath: [
      {
        title: "Discover",
        text: "We list the roles and applications and record what you use today.",
      },
      {
        title: "Design",
        text: "We propose a small set of device standards and the accessories that go with them.",
      },
      {
        title: "Deploy",
        text: "We supply the devices, prepare them to your standard and deliver them to your site.",
      },
      {
        title: "Support",
        text: "We help plan warranty cover, spares and the next refresh.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "Can you supply devices with our standard software already installed?",
        answer: "Where your process allows it, yes. We discuss your standard image and how devices will be enrolled before anything is delivered.",
      },
      {
        question: "Do you supply peripherals as well as computers?",
        answer: "Yes. Monitors, docking stations, headsets and similar accessories can be specified together with the devices.",
      },
      {
        question: "How many device models should we have?",
        answer: "Fewer is easier to support. Most organisations do well with a small range matched to their roles, and we help you choose it.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Equipping a team?", title: "Tell us the roles and we will specify a device standard for each.", button: "Get a quote" },
  seo: {
    title: "Workstations & End-User Devices | Hardware & Infrastructure | OVEEQ Saudi Arabia",
    description: "Business-grade desktops, laptops, thin clients, and peripherals, specified for each role in your organisation. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
