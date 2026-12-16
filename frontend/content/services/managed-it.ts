import type { Service } from "@/lib/content/types";
import { managedItDeploy } from "./deploy-content";

/**
 * Managed IT Support (Professional Services).
 * TODO(client): approve the hero wording, the challenge and approach text, the phase activities, deliverables and outcomes, and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the deliverables and the phase activities describe how OVEEQ really works (they contain no durations, SLAs or guarantees).
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const managedIt: Service = {
  slug: "managed-it",
  pillarSlug: "professional-services",
  order: 4,
  name: "Managed IT Support",
  legacyId: "svc-managed-it",
  icon: "managed-it",
  art: "managed-it",
  summary: "Proactive monitoring, helpdesk support, patch management, and regular health checks: a dependable extension of your team.",
  hero: {
    eyebrow: "Professional Services",
    headline: { before: "A dependable", highlight: "extension of your team." },
    paragraph: "Proactive monitoring, helpdesk support, patch management and regular health checks, so day-to-day IT is looked after and your staff can focus on their own work.",
    stats: [
      { value: "4", label: "Phases" },
      { value: "6", label: "Deliverables" },
      { value: "4", label: "Inputs from you" },
    ],
  },
  relatedVendors: ["microsoft", "veeam", "acronis"],
  blocks: {
    kind: "professional",
    challenge: [
      "Day-to-day IT work never stops: updates to apply, users to help, alerts to read. When it falls on a small team it competes with projects, and small problems grow.",
      "Many organisations need dependable cover for the routine without hiring for every skill.",
    ],
    approach: "We take on the routine work you choose, in a way that is agreed in writing at the start. Monitoring finds issues early, a helpdesk deals with requests, and regular reviews keep the environment in good order. Your team stays informed and keeps the decisions that are yours.",
    phases: [
      {
        title: "Onboard",
        activities: [
          "Record your environment, users and systems",
          "Agree what we look after and what stays with you",
          "Set up monitoring and a way to raise requests",
        ],
        output: "A documented environment and an agreed scope of support",
      },
      {
        title: "Stabilise",
        activities: [
          "Review current issues and any backlog",
          "Bring updates and settings to an agreed standard",
          "Agree how problems are reported and handled",
        ],
        output: "A baseline and a list of improvements",
      },
      {
        title: "Operate",
        activities: ["Monitor systems and respond to alerts", "Handle helpdesk requests", "Apply patches in agreed windows"],
        output: "Regular activity reports",
      },
      {
        title: "Review",
        activities: ["Hold regular health checks", "Review recurring issues and what causes them", "Plan improvements and renewals together"],
        output: "A health check report and an improvement list",
      },
    ],
    deliverables: [
      "Environment record",
      "Support scope document",
      "Monitoring set-up notes",
      "Patch schedule",
      "Regular activity report",
      "Health check report",
    ],
    needFromYou: [
      "A named contact and an escalation path",
      "Access to systems and documentation",
      "A list of users, sites and critical applications",
      "Agreement on when work may take place",
    ],
    outcomes: [
      "Routine IT work handled consistently",
      "Problems found and discussed before they spread",
      "Your team free for projects",
      "A written record of what has been done",
    ],
    relatedServices: ["security-ops", "disaster-recovery"],
  },
  faq: {
    items: [
      {
        question: "Can you support our existing equipment?",
        answer: "Usually, yes. We start by recording what you have and agree what we can support, and we tell you plainly where something is not suitable.",
      },
      {
        question: "Do you replace our IT team?",
        answer: "No. We work with it or, where there is none, act as its extension. You decide how much we take on.",
      },
      {
        question: "How do we contact the helpdesk?",
        answer: "We agree the channels with you at the start, for example email, phone or a ticket portal, so everyone knows where to go.",
      },
      {
        question: "What does support cover?",
        answer: "That is written down at the start: the systems, the tasks and the working arrangements. We agree it before work begins so there are no surprises.",
      },
    ],
    verified: false,
  },
  deploy: managedItDeploy,
  cta: { tag: "Want IT looked after day to day?", title: "Tell us how you support IT today and we will suggest what to take over.", button: "Speak to our team" },
  seo: {
    title: "Managed IT Support | Professional Services | OVEEQ Saudi Arabia",
    description: "Proactive monitoring, helpdesk support, patch management, and regular health checks: a dependable extension of your team. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
