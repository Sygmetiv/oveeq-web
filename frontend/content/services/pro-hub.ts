import type { DeployHead, ProfessionalHub } from "@/lib/content/types";

const head = (title: string, highlight: string, paragraph?: string): DeployHead => ({ title, highlight, paragraph });

/**
 * Hub layout of the Professional Services category page (English only).
 * Service names, summaries and the four phases stay in content/services/pillars.ts and the six service files; this adds the extra sections.
 * No numbers, durations, certifications, partner levels, client names or guarantees.
 * TODO(client): confirm every line below describes how OVEEQ really works (sector list, "Typical first step" lines, arrangement "best for" lines, Riyadh-based team, vendor independence).
 * TODO(client): the service summaries shown on the hub cards are the originals and contain absolute wording: Cloud Migration "zero tolerance for data loss", Disaster Recovery "built around your actual RTO and RPO requirements", IT Deployment "executed with minimal disruption". Approve or reword them in the service files.
 */
export const proHub: ProfessionalHub = {
  hero: {
    callouts: [
      { icon: "layers", label: "Plan · deploy · protect" },
      { icon: "team", label: "One accountable team" },
      { icon: "doc", label: "Plain-language advice" },
    ],
    sceneLabel: "A roadmap with a checklist, a shield and a team, labelled Deploy, Secure and Run",
    floats: ["Deploy", "Secure", "Run"],
    callback: "Speak to our team",
    whatsapp: "Chat on WhatsApp",
  },
  services: {
    head: head("Six services, one way of working", "one way of working", "Each service stands on its own, and they fit together when you need more than one."),
    firstStepLabel: "Typical first step",
    items: [
      { slug: "it-deployment", checks: ["Networks, servers and storage", "Cabling, racks and communication", "Handover and documents"], firstStep: "We walk through your sites and list what is needed." },
      { slug: "cyber-consulting", checks: ["Assessments and architecture review", "Risk analysis and policies", "Working towards NCA requirements"], firstStep: "We agree the scope of the review and who we need to speak to." },
      { slug: "cloud-migration", checks: ["Assessment and target design", "Careful, ordered migration", "Tuning after go-live"], firstStep: "We map what you run and what depends on what." },
      { slug: "managed-it", checks: ["Monitoring and helpdesk", "Patching and backup checks", "Regular health reviews"], firstStep: "We learn your environment and agree how we work together." },
      { slug: "disaster-recovery", checks: ["Business impact review", "Backup and recovery design", "Practised recovery tests"], firstStep: "We work out what must keep running and in what order." },
      { slug: "security-ops", checks: ["Threat monitoring", "Incident response", "SIEM configuration"], firstStep: "We review what you already log and where you have blind spots." },
    ],
  },
  lifecycle: {
    head: head("How the six services fit together", "fit together", "Think of it as a cycle: build the environment, protect it, run it day to day, and be ready to recover it."),
    groups: [
      { icon: "deploy", title: "Deploy", text: "Put the right systems in place, on site or in the cloud.", slugs: ["it-deployment", "cloud-migration"] },
      { icon: "shield", title: "Secure", text: "Find the weak points and keep watch over what you run.", slugs: ["cyber-consulting", "security-ops"] },
      { icon: "care", title: "Run", text: "Look after the everyday work so your team can focus.", slugs: ["managed-it"] },
      { icon: "tested", title: "Recover", text: "Know how the business carries on when something goes wrong.", slugs: ["disaster-recovery"] },
    ],
    note: "Many organisations start with one service and add others as their needs grow.",
  },
  bestFor: {
    label: "Best for",
    lines: [
      "A defined piece of work, such as a new site or a migration.",
      "Keeping an area of IT looked after on a regular basis.",
      "A question, a review or an urgent job without a standing arrangement.",
    ],
  },
  technology: head("Technology we work with", "we work with", "We recommend what fits your needs, from the brands below and others. Select one to read about it."),
  sectors: {
    head: head("Built around how your sector works", "your sector", "The work is similar, the priorities are not."),
    items: [
      { scene: "government", title: "Government", text: "Careful, well-documented work, with clear records of what changed and why." },
      { scene: "education", title: "Education", text: "Systems that cope with busy campuses and a mix of staff, student and guest devices." },
      { scene: "healthcare", title: "Healthcare", text: "Dependable systems and careful handling of sensitive information." },
      { scene: "finance", title: "Finance", text: "Security reviews and recovery planning that stand up to close questions." },
      { scene: "hospitality", title: "Hospitality", text: "Networks and support that keep guest-facing services running smoothly." },
      { scene: "manufacturing", title: "Retail and manufacturing", text: "Connected sites, production areas and warehouses that need to work together." },
    ],
  },
  whyOveeq: {
    head: head("Why work with OVEEQ", "OVEEQ"),
    items: [
      { icon: "team", title: "A Riyadh-based team", text: "People close to you, who can meet and talk things through." },
      { icon: "layers", title: "One accountable team", text: "The same team from the first design to the support that follows." },
      { icon: "vendor", title: "Independent of any one vendor", text: "We recommend what fits your needs, not what suits a supplier." },
      { icon: "schedule", title: "Scope agreed before work starts", text: "You know what is included, and what is not, before we begin." },
    ],
  },
  moreFaq: [
    { question: "Can you help with both hardware and services?", answer: "Yes. Our Hardware & Infrastructure services cover supplying and setting up equipment, and the Technology section lists the brands we work with. We can plan and deliver both together." },
    { question: "Do you work with our existing vendors?", answer: "Yes. We start from what you already run and recommend changes only where they help. If something new is needed, we explain why." },
    { question: "What do we need to prepare before the first conversation?", answer: "Nothing formal. It helps to know what you run today, what is changing and who knows the systems best. We can work out the rest together." },
  ],
  closing: {
    head: head("Where would you like to start?", "start"),
    tag: "Talk to our team",
    callback: "Speak to our team",
    whatsapp: "Chat on WhatsApp",
    call: "Call us",
    next: {
      head: "What happens next",
      steps: [
        { title: "We read your request", text: "Someone on our team reads what you have told us." },
        { title: "We suggest the right service", text: "We point you to the service that fits, or a mix of them." },
        { title: "We scope it with you", text: "We agree what is included before any work begins." },
        { title: "You receive a plan", text: "A written plan you can review and share with your team." },
      ],
    },
  },
  explore: {
    head: head("Explore more", "more"),
    items: [
      { target: "hardware-infrastructure", scene: "server", title: "Hardware & Infrastructure", text: "Servers, networking, security appliances, communication, workstations and power." },
      { target: "digital-solutions", scene: "cloud", title: "Digital Solutions", text: "Software, platforms and cloud services that fit how you work." },
      { target: "technology", scene: "vendor", title: "Technology brands", text: "The brands we work with across infrastructure, security and software." },
    ],
  },
};
