import type { DeployHead, DigitalHub } from "@/lib/content/types";

const head = (title: string, highlight: string, paragraph?: string): DeployHead => ({ title, highlight, paragraph });

/**
 * "Platform workspace" layout of the Digital Solutions category page (English only). Service names, summaries, the integration map, the brands and the stats
 * stay in content/services/pillars.ts and the five service files; this adds the extra sections. No numbers, standards names, partner levels or guarantees.
 * TODO(client): confirm every line describes how OVEEQ really works.
 */
export const digitalHub: DigitalHub = {
  hero: {
    sceneLabel: "An application window with a sidebar of five solution buttons, dashboard tiles, a chat card and a shield card",
    floats: ["Cloud", "Security", "Data", "Teams", "Integrations"],
    metric: "Overview",
  },
  stack: {
    head: head("Build your stack", "your stack", "Choose what you want to achieve. We show the solutions that fit, and you can talk to us about the stack you have built."),
    chips: [
      { label: "Move to the cloud", serviceSlug: "cloud-services" },
      { label: "Protect software and data", serviceSlug: "cyber-software" },
      { label: "Help teams work together", serviceSlug: "collaboration" },
      { label: "Turn data into decisions", serviceSlug: "data-analytics" },
      { label: "Connect our systems", serviceSlug: "system-integration" },
    ],
    panelTitle: "Your starting stack",
    talk: "Talk to us about this stack",
    summary: "{n} selected",
    empty: "Pick one or more goals to see where to start.",
    clear: "Clear",
    viewLabel: "View service",
  },
  explorer: {
    head: head("Explore the solutions", "the solutions", "Pick one to see what it covers and which brands we work with."),
    viewLabel: "View service",
    items: [
      { serviceSlug: "cloud-services", checks: ["Public, private and hybrid", "Migration and operations", "Backup and recovery"] },
      { serviceSlug: "cyber-software", checks: ["Endpoint and email protection", "Identity and access", "Monitoring platforms"] },
      { serviceSlug: "collaboration", checks: ["Meetings and calling", "Productivity suites", "Rooms and devices"] },
      { serviceSlug: "data-analytics", checks: ["Dashboards and reports", "Data platforms", "AI-assisted analytics"] }, // TODO(client): confirm
      { serviceSlug: "system-integration", checks: ["ERP and APIs", "Middleware and bridges", "Data synchronisation"] },
    ],
  },
  bento: {
    head: head("Plugs into everything", "into everything", "Choose one to start. The connections are designed in from the beginning, so adding the next one is straightforward."),
    connectTitle: "Your business at the centre",
    tiles: [
      { icon: "reuse", title: "Systems that talk to each other", text: "Data moves between applications once, instead of being typed in again and again." },
      { icon: "shield", title: "Security built in", text: "Sign-in, access and protection are planned together with each platform, not added afterwards." },
      { icon: "growth", title: "Decisions on firmer ground", text: "Reports draw on the same data your teams work with, so people are looking at the same numbers." },
    ],
    fit: { title: "Chosen for fit, not catalogue", text: "We pick between platforms on how well they suit your business, and tell you plainly when a simpler option will do." },
  },
  brands: head("Brands we draw from", "we draw from", "We choose between them on how well they fit your business, and we tell you plainly when a simpler option will do."),
  board: {
    head: head("How adoption works", "adoption works", "Four steps, whichever solution you start with."),
    getLabel: "You get",
    steps: [
      { icon: "assess", title: "Understand", text: "We learn how your teams work and what is getting in the way.", get: "A short summary of what matters most" },
      { icon: "architect", title: "Choose", text: "We recommend the platforms that fit, with a reason for each.", get: "A clear shortlist with reasons" },
      { icon: "deploy", title: "Deploy", text: "We set up, connect and test in stages that suit you.", get: "Working platforms, tested with your team" },
      { icon: "team", title: "Adopt", text: "We help people use it, and stay available for questions.", get: "Guides, sessions and follow-up help" },
    ],
  },
  faq: {
    verified: false, // TODO(client): approve every answer
    items: [
      { question: "How do we choose between the solutions?", answer: "Tell us what is slowing your teams down. We will suggest where to start and explain why, and what could follow." },
      { question: "Can we start with just one?", answer: "Yes. Each solution stands on its own, and most organisations begin with one and add others later." },
      { question: "Are you selling licences or services?", answer: "Both are possible. We can advise on and arrange licensing, and provide the work to set it up. We agree which you need at the start." }, // TODO(client): confirm
      { question: "Will it work with the systems we already have?", answer: "We start from what you run today and plan connections to it. If something cannot be connected, we tell you plainly." },
      { question: "How are the platforms kept secure?", answer: "Sign-in, access and protection are planned together with each platform, and we explain the choices in plain terms." },
      { question: "What support do we get after go-live?", answer: "Help with questions, adjustments and training, so people can get the most from what was set up." },
    ],
  },
  closing: {
    head: head("Curious what would fit?", "would fit"),
    tag: "Talk to our team",
    callback: "Explore options",
    whatsapp: "Chat on WhatsApp",
    call: "Call us",
    next: {
      head: "What happens next",
      steps: [
        { title: "We read your request", text: "Someone on our team reads what you have told us." },
        { title: "We learn how your teams work", text: "A short conversation about your people and systems." },
        { title: "We show the options", text: "A few clear choices, with the reasons for each." },
        { title: "You receive a plan", text: "A written plan you can review and share." },
      ],
    },
  },
};
