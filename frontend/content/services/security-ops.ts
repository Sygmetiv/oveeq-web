import type { Service } from "@/lib/content/types";
import { securityOpsDeploy } from "./deploy-content";

/**
 * Security Operations (Professional Services).
 * TODO(client): approve the hero wording, the challenge and approach text, the phase activities, deliverables and outcomes, and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the deliverables and the phase activities describe how OVEEQ really works (they contain no durations, SLAs or guarantees).
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const securityOps: Service = {
  slug: "security-ops",
  pillarSlug: "professional-services",
  order: 6,
  name: "Security Operations",
  legacyId: "svc-security-ops",
  icon: "security-ops",
  art: "security-ops",
  summary: "Threat monitoring, incident response, SIEM configuration, and SOC-as-a-service, watching over your environment.",
  hero: {
    eyebrow: "Professional Services",
    headline: { before: "Security operations", highlight: "watching your environment." },
    paragraph: "Threat monitoring, incident response, SIEM configuration and SOC-as-a-service, so unusual activity is seen, understood and acted on.",
    stats: [
      { value: "4", label: "Phases" },
      { value: "6", label: "Deliverables" },
      { value: "4", label: "Inputs from you" },
    ],
  },
  relatedVendors: ["crowdstrike", "palo-alto-networks", "linkshadow"],
  blocks: {
    kind: "professional",
    challenge: [
      "Security tools raise alerts all day. Without people and process to read them, important signals are lost among routine noise.",
      "When something does happen, the first hour often decides how well it goes, and that hour is a poor time to work out who does what.",
    ],
    approach: "We set up monitoring that fits your environment, tune it so alerts are worth reading, and agree in advance what happens when one matters. Whether you run operations yourselves with our help or use our service, the response steps are written down and understood.",
    phases: [
      {
        title: "Scope",
        activities: ["Choose the systems and logs to monitor", "Agree what counts as an incident for you", "Name who is contacted and when"],
        output: "A monitoring scope and a contact list",
      },
      {
        title: "Build",
        activities: [
          "Configure the SIEM and log collection",
          "Write detection rules for what matters most",
          "Connect the tools your team already uses",
        ],
        output: "A working monitoring set-up",
      },
      {
        title: "Operate",
        activities: ["Watch alerts and investigate", "Respond according to the agreed steps", "Record what happened and what was done"],
        output: "Incident records and regular reports",
      },
      {
        title: "Improve",
        activities: ["Review incidents and false alarms", "Tune rules and playbooks", "Report trends to your team"],
        output: "Updated rules and a review report",
      },
    ],
    deliverables: ["Monitoring scope", "SIEM configuration notes", "Incident response plan", "Playbooks", "Incident records", "Review report"],
    needFromYou: [
      "A list of the systems and logs that matter",
      "Contacts and decision-makers for incidents",
      "Access for log collection",
      "Agreement on how far we may act on your behalf",
    ],
    outcomes: [
      "Alerts that are read and understood",
      "A response plan written before it is needed",
      "Clear records of what was seen and done",
      "A team that knows who does what in an incident",
    ],
    relatedServices: ["cyber-consulting", "managed-it"],
  },
  faq: {
    items: [
      {
        question: "What is SOC-as-a-service?",
        answer: "A security operations centre run for you by a provider. Trained analysts watch your alerts and respond according to steps you have agreed.",
      },
      {
        question: "Can you work with the tools we already use?",
        answer: "Often yes. We review what you have and connect to it where it makes sense, and we tell you where something should change.",
      },
      {
        question: "Who decides what we do during an incident?",
        answer: "You do. We agree beforehand how far we may act and when we must call you, and we keep those limits in the plan.",
      },
      {
        question: "Do you replace our security team?",
        answer: "No. We support it. We can take on monitoring and first response while your team keeps the decisions.",
      },
    ],
    verified: false,
  },
  deploy: securityOpsDeploy,
  cta: { tag: "Who is watching your environment?", title: "Tell us what you monitor today and we will talk through the options.", button: "Speak to our team" },
  seo: {
    title: "Security Operations | Professional Services | OVEEQ Saudi Arabia",
    description: "Threat monitoring, incident response, SIEM configuration, and SOC-as-a-service, watching over your environment. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
