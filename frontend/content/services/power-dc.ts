import type { Service } from "@/lib/content/types";

/**
 * Power & Data Centre Infrastructure (Hardware & Infrastructure).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the specification rows, sizing questions, environments and delivery steps match how OVEEQ works.
 * TODO(client): the original card text (`summary`) says "ensuring continuous uptime"; confirm or soften it, because we make no uptime claims.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const powerDc: Service = {
  slug: "power-dc",
  pillarSlug: "hardware-infrastructure",
  order: 6,
  name: "Power & Data Centre Infrastructure",
  legacyId: "svc-power-dc",
  icon: "power-dc",
  art: "power-dc",
  summary: "UPS systems, PDUs, precision cooling, structured cabling, and rack enclosures, ensuring continuous uptime.",
  hero: {
    eyebrow: "Hardware & Infrastructure",
    headline: { before: "Power and cooling", highlight: "behind every rack." },
    paragraph: "UPS, PDUs, precision cooling, structured cabling and rack enclosures for server rooms and data centres, planned together so the equipment has a stable home.",
    stats: [
      { value: "6", label: "Specification areas" },
      { value: "4", label: "Delivery steps" },
      { value: "2", label: "Related brands" },
    ],
  },
  relatedVendors: ["schneider-electric", "panduit"],
  blocks: {
    kind: "hardware",
    code: "HW-06",
    appliesTo: ["Server rooms", "Data centres", "Network and communication rooms", "Branch equipment cabinets"],
    specs: [
      {
        item: "Power load",
        look: "The total power the equipment draws today, with room for what you will add.",
        options: ["Per-rack load", "Phases", "Growth margin"],
      },
      {
        item: "UPS and batteries",
        look: "How long equipment keeps running when mains power is lost, and how it shuts down safely.",
        options: ["Online UPS", "Modular UPS", "Battery runtime"],
      },
      {
        item: "Power distribution",
        look: "How power reaches each device inside the rack.",
        options: ["Metered PDUs", "Switched PDUs", "Dual feeds"],
      },
      {
        item: "Cooling",
        look: "Removing the heat the equipment makes, matched to the room and the load.",
        options: ["Precision cooling", "In-row cooling", "Containment"],
      },
      {
        item: "Racks and cabling",
        look: "Enclosures and structured cabling that keep the room tidy and serviceable.",
        options: ["Rack enclosures", "Structured cabling", "Cable management"],
      },
      {
        item: "Monitoring",
        look: "Seeing power, temperature and alarms before they become problems.",
        options: ["Environmental sensors", "Power monitoring", "Alerts"],
      },
    ],
    sizingQuestions: [
      "How much power does the equipment draw today, and what will you add?",
      "How long should equipment run on batteries before it shuts down safely?",
      "Is there a generator or a second power feed?",
      "What cooling does the room have, and how is the heat removed?",
      "How many racks will the room hold, and how will cables reach them?",
      "Who monitors power and temperature, and how are they alerted?",
    ],
    environments: [
      {
        title: "Small server room",
        text: "One or two racks with a UPS, a PDU and a room cooling unit, kept simple and clearly labelled.",
      },
      {
        title: "Network and communication rooms",
        text: "Compact rooms or cabinets where power, cooling and cable routing share limited space.",
      },
      {
        title: "Dedicated data centre",
        text: "Several racks with managed power, precision cooling and structured cabling planned together.",
      },
    ],
    deliveryPath: [
      {
        title: "Discover",
        text: "We survey the room, measure the load and note the power and cooling already in place.",
      },
      {
        title: "Design",
        text: "We plan racks, power, cooling and cabling together and share a layout for review.",
      },
      {
        title: "Deploy",
        text: "We install racks, power and cabling, and test the changeover to battery power.",
      },
      {
        title: "Support",
        text: "We document the room and help with monitoring, expansion and maintenance planning.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "Do we need precision cooling for a small server room?",
        answer: "Not always. Smaller rooms can sometimes be served by suitable room cooling. We look at the heat load and the room before recommending anything.",
      },
      {
        question: "Can you add to a room that is already running?",
        answer: "Yes. We plan changes so existing equipment keeps running, and we agree in advance any work that needs a short interruption.",
      },
      {
        question: "Do you handle the building and electrical work?",
        answer: "We plan and supply the infrastructure and coordinate with the people who carry out building or electrical work on your site. We confirm who is responsible for what in each project.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Building or upgrading a server room?", title: "Share the room and the load and we will plan power, cooling and cabling together.", button: "Get a quote" },
  seo: {
    title: "Power & Data Centre Infrastructure | Hardware & Infrastructure | OVEEQ Saudi Arabia",
    description: "Power, cooling, structured cabling and rack enclosures for server rooms and data centres, planned together by OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
