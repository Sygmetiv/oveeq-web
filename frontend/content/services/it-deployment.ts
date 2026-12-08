import type { Service } from "@/lib/content/types";

/**
 * IT Infrastructure Deployment (Professional Services).
 * TODO(client): approve the hero wording, the challenge and approach text, the phase activities, deliverables and outcomes, and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the deliverables and the phase activities describe how OVEEQ really works (they contain no durations, SLAs or guarantees).
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const itDeployment: Service = {
  slug: "it-deployment",
  pillarSlug: "professional-services",
  order: 1,
  name: "IT Infrastructure Deployment",
  legacyId: "svc-it-deployment",
  icon: "it-deployment",
  art: "it-deployment",
  summary: "End-to-end deployment of servers, networks, storage, and communication systems, executed with minimal disruption.",
  hero: {
    eyebrow: "Professional Services",
    headline: { before: "Deployment", highlight: "without the disruption." },
    paragraph: "We plan and carry out the rollout of servers, networks, storage and communication systems, sequenced around your working day so people keep working while the change happens.",
    stats: [
      { value: "4", label: "Phases" },
      { value: "6", label: "Deliverables" },
      { value: "4", label: "Inputs from you" },
    ],
  },
  relatedVendors: ["dell", "cisco", "hpe-aruba"],
  blocks: {
    kind: "professional",
    challenge: [
      "Rolling out new servers, network equipment and communication systems touches almost every part of a working business, and the people who depend on it cannot stop and wait.",
      "Projects run into trouble when the plan is vague, when equipment arrives before the site is ready, or when nobody owns the order in which things change.",
    ],
    approach: "We treat the rollout as a sequence, not a single event. We agree the order of changes with you, prepare each stage in advance, and carry them out so that people keep working while the new environment is built beside the old one.",
    phases: [
      {
        title: "Plan",
        activities: [
          "Review the current environment and the target design",
          "Agree the order of changes and who approves each one",
          "Check site readiness: space, power, cabling and access",
        ],
        output: "An agreed rollout plan",
      },
      {
        title: "Prepare",
        activities: [
          "Stage and configure equipment before it reaches your site",
          "Prepare the cutover steps and a way back for each one",
          "Brief the people who will be affected",
        ],
        output: "Equipment ready to install and a cutover checklist",
      },
      {
        title: "Deploy",
        activities: [
          "Install and connect equipment in the agreed order",
          "Move services across in planned windows",
          "Test each stage against the design",
        ],
        output: "Working systems, tested against the design",
      },
      {
        title: "Hand over",
        activities: ["Walk your team through what was installed", "Document the final configuration", "Review what remains open"],
        output: "Handover documents and a list of open items",
      },
    ],
    deliverables: ["Rollout plan", "Equipment and cabling schedule", "Cutover checklist", "Test record", "As-built documentation", "Handover notes"],
    needFromYou: [
      "Access to the sites and rooms involved",
      "A named person who can approve changes",
      "The people who know the current systems",
      "Agreed times when changes can take place",
    ],
    outcomes: [
      "A new environment that works as designed",
      "Fewer surprises on the day of each change",
      "Documentation your team can use after we leave",
      "A clear record of what was installed and where",
    ],
    relatedServices: ["managed-it", "cloud-migration"],
  },
  faq: {
    items: [
      {
        question: "Can you deploy alongside equipment we already have?",
        answer: "Yes. We plan new equipment to sit beside the old, and move services over in steps so the existing environment keeps working until each part is proven.",
      },
      {
        question: "Do you supply the equipment as well?",
        answer: "We can. Our Hardware & Infrastructure services cover sourcing and supply, and deployment can be agreed with or without them.",
      },
      {
        question: "How do you limit disruption to staff?",
        answer: "By agreeing the order of changes and the times for them with you in advance, and by preparing each step beforehand.",
      },
      {
        question: "What happens after the deployment is finished?",
        answer: "We hand over documentation and explain it to your team. If you want ongoing help, our Managed IT Support service can continue from there.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Preparing a rollout?", title: "Tell us what is changing and when, and we will plan the deployment around it.", button: "Speak to our team" },
  seo: {
    title: "IT Infrastructure Deployment | Professional Services | OVEEQ Saudi Arabia",
    description: "End-to-end deployment of servers, networks, storage, and communication systems, executed with minimal disruption. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
