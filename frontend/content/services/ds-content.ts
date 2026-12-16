import type { DeployHead, DsPage } from "@/lib/content/types";

const g = (title: string, highlight: string, paragraph?: string): DeployHead => ({ title, highlight, paragraph });

/**
 * Template-specific parts of the five Digital Solutions pages ("platform workspace" layouts). The shared text (coverage cards, process, deliverables,
 * sectors, why OVEEQ, FAQ, closing, related) is in digital-content.ts. No numbers, standards names, partner levels, prices or guarantees.
 * TODO(client): confirm every line describes how OVEEQ really works.
 */

/* DS-1 product tour */
export const cloudServicesDs: DsPage = {
  template: "tour",
  paths: {
    head: g("Choose your path", "your path", "Five directions a cloud programme usually takes. Pick the one closest to where you are."),
    items: [
      { title: "Migrate", outcome: "Speed", text: "Move workloads in an order that suits your team, checking each step before the next." },
      { title: "Modernise", outcome: "Agility", text: "Update applications so they use the platform well, rather than just sitting on it." },
      { title: "Optimise", outcome: "Efficiency", text: "Review what you use and pay for, and tune it to what you actually need." },
      { title: "Manage", outcome: "Control", text: "Hand the everyday running to people who know the environment, with changes agreed with you." },
      { title: "Protect", outcome: "Resilience", text: "Keep copies of your data that you can restore, and practise getting it back." },
    ],
  },
  picker: {
    head: g("Where should we start?", "start", "Choose the situation that sounds most like yours."),
    rows: [
      { situation: "Hardware refresh is due", start: "Migration and modernisation", questions: ["What runs on the old hardware?", "Which workloads suit the cloud?", "What must stay on site?"], get: "A view of what to move, what to keep and in what order" },
      { situation: "Cloud costs are rising", start: "Cost review and optimisation", questions: ["What do you use today?", "Which licences overlap?", "Who owns each workload?"], get: "A plain summary of where money goes and what can change" },
      { situation: "The cloud is hard to run", start: "Operations and managed services", questions: ["Who looks after it now?", "What breaks most often?", "What would you like to hand over?"], get: "A way of running it that your team can follow" },
      { situation: "Unsure about continuity", start: "Backup and recovery", questions: ["What must keep running?", "Where are copies kept?", "When did you last restore?"], get: "A backup design and a restore you have practised" },
      { situation: "People need remote access", start: "Virtual desktops and productivity suites", questions: ["Who needs access, from where?", "Which apps do they use?", "What devices are involved?"], get: "A consistent way for people to reach their work" },
    ],
  },
};
export const dataAnalyticsDs: DsPage = {
  template: "tour",
  paths: {
    head: g("Choose your path", "your path", "Five directions an analytics programme usually takes."),
    items: [
      { title: "Collect", outcome: "Clarity", text: "Bring data from your systems into one place so it can be used." },
      { title: "Model", outcome: "Consistency", text: "Agree shared definitions, so everyone means the same thing by the same word." },
      { title: "Report", outcome: "Insight", text: "Build dashboards around the questions people actually ask." },
      { title: "Govern", outcome: "Control", text: "Decide who may see and change which data." },
      { title: "Adopt", outcome: "Confidence", text: "Help people feel comfortable reading and using what is built." },
    ],
  },
  picker: {
    head: g("Where should we start?", "start", "Choose the situation that sounds most like yours."),
    rows: [
      { situation: "Reports come from spreadsheets", start: "Business intelligence and dashboards", questions: ["Who builds the reports now?", "Which numbers do people argue about?", "How often are they updated?"], get: "A first dashboard built on shared definitions" },
      { situation: "Data lives in many systems", start: "Data platforms and pipelines", questions: ["Which systems hold the data?", "How clean is it?", "Who owns each source?"], get: "A plan to bring the data together" },
      { situation: "Not sure who can see what", start: "Data governance and access", questions: ["Who has access today?", "What is sensitive?", "Who decides?"], get: "A clear record of roles and access" },
      { situation: "Teams do not use the reports", start: "Adoption and training", questions: ["What do people find hard?", "Which reports matter most?", "Who could lead?"], get: "Guides and sessions that fit your teams" },
    ],
  },
};

/* DS-2 solution catalogue */
export const cyberSoftwareDs: DsPage = {
  template: "catalogue",
  catalogue: {
    head: g("The security catalogue", "security catalogue", "Filter by what you want to do: protect, detect or respond."),
    categories: ["Protect", "Detect", "Respond"],
    // endpoint, email, identity, DLP, monitoring, cloud, network/firewall, application
    map: [0, 0, 0, 0, 1, 1, 0, 2],
  },
  compare: {
    head: g("Managed or self-run?", "self-run", "Two ways of running the same platforms. Which fits depends on your team."),
    items: [
      { title: "Platform only", text: "We set the platforms up and hand them to your team to run.", points: ["Set-up and tuning", "Guides for your staff", "Help when you ask"] },
      { title: "Platform with monitoring", text: "We set the platforms up, and people watch what they report.", points: ["Set-up and tuning", "Alerts reviewed by people", "Agreed steps when something happens"], link: "/services/professional-services/security-ops" }, // TODO(client): confirm what OVEEQ offers
    ],
  },
};
export const collaborationDs: DsPage = {
  template: "catalogue",
  catalogue: {
    head: g("The collaboration catalogue", "collaboration catalogue", "Filter by how people work: meet, call or work together."),
    categories: ["Meet", "Call", "Work"],
    // unified comms/meetings, productivity, digital workplace, contact centre, rooms, adoption
    map: [0, 2, 2, 1, 0, 2],
  },
  compare: {
    head: g("Meeting room or everyone's desk?", "everyone's desk", "Two places people meet. Most organisations need both."),
    items: [
      { title: "The meeting room", text: "Rooms, cameras and displays that join a call without fuss.", points: ["Room systems", "Cameras and audio", "One-touch joining"] },
      { title: "Everyone's desk", text: "Calls, chat and files that work the same from any place.", points: ["Meetings and calling", "Chat and files", "Sign-in and access"] },
    ],
  },
};

/* DS-3 integration map */
export const systemIntegrationDs: DsPage = {
  template: "map",
  map: {
    nodes: ["ERP", "Applications", "Data", "Identity", "Legacy"],
    chapters: [
      { node: 0, title: "Discover systems", text: "We list what you run, who owns it and what it depends on, starting with the core business system." },
      { node: 1, title: "Map data flows", text: "We trace where information starts, where it goes and why, between your applications." },
      { node: 2, title: "Build and connect", text: "We create the interfaces and middleware in agreed stages, so shared data stays consistent." },
      { node: 3, title: "Test", text: "We check each connection with real data and your team, including who may see what." },
      { node: 4, title: "Hand over and support", text: "We document everything, including links to older systems, and stay available." },
    ],
    before: { title: "Before", points: ["Figures copied between screens", "Several versions of the same data", "Older systems kept apart"] },
    after: { title: "After", points: ["Data entered once and shared", "One consistent set of numbers", "Old and new working together"] },
    chips: { head: g("What we connect", "we connect"), items: ["ERP", "Finance", "Operations", "Identity and sign-in", "Reporting tools", "Older systems", "Customer systems", "Messaging"] },
  },
};
