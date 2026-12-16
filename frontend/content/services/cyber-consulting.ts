import type { Service } from "@/lib/content/types";
import { cyberConsultingDeploy } from "./deploy-content";

/**
 * Cybersecurity Consulting & NCA Compliance (Professional Services).
 * TODO(client): approve the hero wording, the challenge and approach text, the phase activities, deliverables and outcomes, and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): keep the NCA wording no stronger than the existing site ("aligned with National Cybersecurity Authority requirements"); the FAQ states that a review is not compliance.
 * TODO(client): confirm the deliverables and the phase activities describe how OVEEQ really works (they contain no durations, SLAs or guarantees).
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const cyberConsulting: Service = {
  slug: "cyber-consulting",
  pillarSlug: "professional-services",
  order: 2,
  name: "Cybersecurity Consulting & NCA Compliance",
  legacyId: "svc-cyber-consulting",
  icon: "cyber-consulting",
  art: "cyber-consulting",
  summary: "Vulnerability assessments, security architecture reviews, risk analysis, and policy development, aligned with National Cybersecurity Authority requirements.",
  hero: {
    eyebrow: "Professional Services",
    headline: { before: "Cybersecurity advice,", highlight: "aligned with NCA requirements." },
    paragraph: "Vulnerability assessments, security architecture reviews, risk analysis and policy development, aligned with National Cybersecurity Authority requirements and explained in plain language.",
    stats: [
      { value: "4", label: "Phases" },
      { value: "6", label: "Deliverables" },
      { value: "4", label: "Inputs from you" },
    ],
  },
  relatedVendors: ["palo-alto-networks", "fortinet", "crowdstrike"],
  blocks: {
    kind: "professional",
    challenge: [
      "Security work often begins after something has gone wrong, or when a requirement arrives and nobody is sure how far the organisation already goes towards it.",
      "Without a plain picture of the current position, money and effort go to the loudest worry rather than the most important one.",
    ],
    approach: "We start by looking at how your environment is actually built and run, then compare it with the National Cybersecurity Authority requirements that apply to you. We explain what we find in plain language and help you put the findings in an order that makes sense for your organisation.",
    phases: [
      {
        title: "Scope",
        activities: [
          "Agree which systems, sites and requirements are in scope",
          "Collect existing policies, diagrams and asset lists",
          "Agree who we speak to and how findings are shared",
        ],
        output: "An agreed scope and a list of what we will review",
      },
      {
        title: "Assess",
        activities: [
          "Run vulnerability assessments on the systems in scope",
          "Review the security architecture and how it is configured",
          "Compare current practice with the requirements in scope",
        ],
        output: "A set of findings with supporting evidence",
      },
      {
        title: "Analyse",
        activities: [
          "Assess the risk of each finding in the context of your business",
          "Group the findings into themes",
          "Propose an order of work",
        ],
        output: "A risk analysis and a proposed order of work",
      },
      {
        title: "Advise",
        activities: [
          "Draft or update the policies that are missing",
          "Walk your team through the findings",
          "Agree next steps and who owns them",
        ],
        output: "A report, a roadmap and draft policies",
      },
    ],
    deliverables: [
      "Assessment report",
      "Security architecture review",
      "Risk register",
      "Prioritised roadmap",
      "Draft policies and procedures",
      "Findings presentation",
    ],
    needFromYou: [
      "Access to the systems and documents in scope",
      "Time with the people who run them",
      "A decision-maker for scope and priorities",
      "Existing policies, even if they are incomplete",
    ],
    outcomes: [
      "A shared, plain-language picture of your security position",
      "Findings ranked so effort goes where it matters",
      "Policies that match how you really work",
      "A clearer view of where you stand against the requirements reviewed",
    ],
    relatedServices: ["security-ops", "disaster-recovery"],
  },
  faq: {
    items: [
      {
        question: "Does a review mean we meet the NCA requirements?",
        answer: "No. A review shows where you stand and what to address. Meeting a requirement depends on the actions you then take and on the body that assesses it. We help you understand and plan that work.",
      },
      {
        question: "Will testing disturb our systems?",
        answer: "We agree the scope, the methods and the timing with you before any testing starts, and we avoid methods that could harm live services unless you ask for them.",
      },
      {
        question: "Can you help write our policies?",
        answer: "Yes. We can draft or update policies and procedures with you so they describe what your organisation really does.",
      },
      {
        question: "Do you fix what you find?",
        answer: "We can advise and, where it suits you, help carry out the work through our other services. We agree that separately from the review.",
      },
    ],
    verified: false,
  },
  deploy: cyberConsultingDeploy,
  cta: { tag: "Want a clear view of your security position?", title: "Talk to us about where to start and what to review first.", button: "Speak to our team" },
  seo: {
    title: "Cybersecurity Consulting & NCA Compliance | Professional Services | OVEEQ Saudi Arabia",
    description: "Vulnerability assessments, security architecture reviews, risk analysis, and policy development, aligned with National Cybersecurity Authority requirements. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
