import type { Service } from "@/lib/content/types";
import { disasterRecoveryDeploy } from "./deploy-content";

/**
 * Disaster Recovery & Business Continuity (Professional Services).
 * TODO(client): approve the hero wording, the challenge and approach text, the phase activities, deliverables and outcomes, and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the deliverables and the phase activities describe how OVEEQ really works (they contain no durations, SLAs or guarantees).
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const disasterRecovery: Service = {
  slug: "disaster-recovery",
  pillarSlug: "professional-services",
  order: 5,
  name: "Disaster Recovery & Business Continuity",
  legacyId: "svc-disaster-recovery",
  icon: "disaster-recovery",
  art: "disaster-recovery",
  summary: "Backup strategy design, recovery testing, and business continuity planning built around your actual RTO and RPO requirements.",
  hero: {
    eyebrow: "Professional Services",
    headline: { before: "Recovery you have", highlight: "tested, not assumed." },
    paragraph: "Backup strategy design, recovery testing and business continuity planning, built around your own recovery time and recovery point requirements.",
    stats: [
      { value: "4", label: "Phases" },
      { value: "6", label: "Deliverables" },
      { value: "4", label: "Inputs from you" },
    ],
  },
  relatedVendors: ["veeam", "veritas", "acronis", "exagrid"],
  blocks: {
    kind: "professional",
    challenge: [
      "Many organisations back up their data and assume they could recover. The first real test often happens during an incident, when time is short and nothing has been practised.",
      "Recovery depends on more than copies of data: on order, access, people and a plan everyone has seen.",
    ],
    approach: "We work backwards from what the business cannot do without. We agree how much downtime and how much data loss each system can tolerate, design backup and recovery to fit, and then test it, so the plan is something you have seen working rather than something written down.",
    phases: [
      {
        title: "Understand",
        activities: [
          "Identify critical systems and their dependencies",
          "Agree acceptable recovery time and data loss for each",
          "Review current backups and where they are kept",
        ],
        output: "A list of critical systems with agreed recovery targets",
      },
      {
        title: "Design",
        activities: [
          "Design backup, replication and recovery methods",
          "Choose where copies are held",
          "Draft the continuity plan and responsibilities",
        ],
        output: "A recovery design and a draft continuity plan",
      },
      {
        title: "Implement",
        activities: [
          "Set up backup and recovery tooling",
          "Document the recovery steps for each system",
          "Train the people who carry them out",
        ],
        output: "Working backups and recovery runbooks",
      },
      {
        title: "Test",
        activities: ["Run recovery tests on agreed systems", "Record what worked and what did not", "Update the plan and repeat as needed"],
        output: "Test results and an updated plan",
      },
    ],
    deliverables: [
      "Critical systems register",
      "Recovery targets",
      "Backup and recovery design",
      "Business continuity plan",
      "Recovery runbooks",
      "Test report",
    ],
    needFromYou: [
      "Agreement on which systems matter most",
      "Business input on acceptable downtime",
      "Access to current backup and storage systems",
      "People to take part in tests",
    ],
    outcomes: [
      "Recovery targets the business has agreed",
      "A plan people have actually practised",
      "Backups that have been shown to restore",
      "Clear roles for when something goes wrong",
    ],
    relatedServices: ["security-ops", "managed-it"],
  },
  faq: {
    items: [
      {
        question: "What are RTO and RPO?",
        answer: "Recovery time objective is how long you can be without a system. Recovery point objective is how much recent data you can afford to lose. We agree both with you for each important system.",
      },
      {
        question: "Do you test with live systems?",
        answer: "We agree what to test and when with you first, and we choose methods that avoid harming live services.",
      },
      {
        question: "Can you work with the backup tools we already own?",
        answer: "Often yes. We review them first and tell you whether they meet the targets you set.",
      },
      {
        question: "Is business continuity only about IT?",
        answer: "No. It also covers people, premises and communication. We focus on technology and help you connect it to the wider plan.",
      },
    ],
    verified: false,
  },
  deploy: disasterRecoveryDeploy,
  cta: { tag: "Unsure your recovery would work?", title: "Tell us what must keep running and we will help you plan and test for it.", button: "Speak to our team" },
  seo: {
    title: "Disaster Recovery & Business Continuity | Professional Services | OVEEQ Saudi Arabia",
    description: "Backup strategy design, recovery testing, and business continuity planning built around your actual RTO and RPO requirements. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
