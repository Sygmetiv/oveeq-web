import type { Service } from "@/lib/content/types";
import { cloudMigrationDeploy } from "./deploy-content";

/**
 * Cloud Migration (Professional Services).
 * TODO(client): approve the hero wording, the challenge and approach text, the phase activities, deliverables and outcomes, and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the deliverables and the phase activities describe how OVEEQ really works (they contain no durations, SLAs or guarantees).
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const cloudMigration: Service = {
  slug: "cloud-migration",
  pillarSlug: "professional-services",
  order: 3,
  name: "Cloud Migration",
  legacyId: "svc-cloud-migration",
  icon: "cloud-migration",
  art: "cloud-migration",
  summary: "Assessment, planning, and execution of cloud migrations to public, private, or hybrid environments with zero tolerance for data loss.",
  hero: {
    eyebrow: "Professional Services",
    headline: { before: "Cloud migration,", highlight: "planned before it moves." },
    paragraph: "Assessment, planning and execution of moves to public, private or hybrid environments, with care taken to protect your data at every stage.",
    stats: [
      { value: "4", label: "Phases" },
      { value: "6", label: "Deliverables" },
      { value: "4", label: "Inputs from you" },
    ],
  },
  relatedVendors: ["microsoft", "vmware", "veeam"],
  blocks: {
    kind: "professional",
    challenge: [
      "Moving workloads to the cloud is easy to start and easy to get wrong. Applications depend on each other in ways nobody wrote down, and data has to arrive complete and in working order.",
      "Without a plan, costs and risks are discovered after the move instead of before it.",
    ],
    approach: "We begin with an honest inventory of what you run and what each application depends on. From it we decide with you what should move, what should stay and in what order, and we prepare every move so that it can be tested and, where needed, reversed.",
    phases: [
      {
        title: "Assess",
        activities: [
          "List applications, data and dependencies",
          "Review licences, security and connectivity needs",
          "Group workloads by how ready they are to move",
        ],
        output: "An inventory and a view of what is ready to move",
      },
      {
        title: "Plan",
        activities: [
          "Choose the target: public, private or hybrid",
          "Design the landing environment",
          "Agree the order of moves and the test for each",
        ],
        output: "A migration plan and a target design",
      },
      {
        title: "Migrate",
        activities: [
          "Build the target environment",
          "Move data and workloads in the agreed order",
          "Test each workload before and after the move",
        ],
        output: "Workloads running in the new environment",
      },
      {
        title: "Optimise",
        activities: ["Review usage and settings after the move", "Retire what is no longer needed", "Hand over operating notes"],
        output: "A tidied environment and operating notes",
      },
    ],
    deliverables: [
      "Application and dependency inventory",
      "Target architecture",
      "Migration plan",
      "Test plans",
      "Cutover runbook",
      "Post-move review",
    ],
    needFromYou: [
      "A list of the applications and who owns them",
      "Access to the current environment",
      "Decisions on what may move and when",
      "People available to test after each move",
    ],
    outcomes: [
      "A move that follows a plan you have seen and agreed",
      "Data and applications checked at each stage",
      "An environment your team understands",
      "A clear picture of what you run and why",
    ],
    relatedServices: ["it-deployment", "disaster-recovery"],
  },
  faq: {
    items: [
      {
        question: "Does everything need to move to the cloud?",
        answer: "No. Some workloads suit the cloud and some do not. We help you decide on the facts, and many organisations keep part of their environment where it is.",
      },
      {
        question: "Can the move happen without stopping the business?",
        answer: "We plan moves in steps and agree the timing with you. Some steps need a short window, and we agree those in advance.",
      },
      {
        question: "Which cloud platform will you recommend?",
        answer: "The one that fits your workloads and requirements. We work with several and explain why we suggest one. Our Cloud Services page covers the platform side.",
      },
      {
        question: "What about data protection?",
        answer: "We include data location, access and protection in the design, and we confirm the requirements that apply to you before moving anything.",
      },
    ],
    verified: false,
  },
  deploy: cloudMigrationDeploy,
  cta: { tag: "Thinking about moving to the cloud?", title: "Tell us what you run today and we will help you decide what moves, and when.", button: "Speak to our team" },
  seo: {
    title: "Cloud Migration | Professional Services | OVEEQ Saudi Arabia",
    description: "Assessment, planning, and execution of cloud migrations to public, private, or hybrid environments with zero tolerance for data loss. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
