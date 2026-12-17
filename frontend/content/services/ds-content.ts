import type { DeployHead, DsPage } from "@/lib/content/types";

const g = (title: string, highlight: string, paragraph?: string): DeployHead => ({ title, highlight, paragraph });

/**
 * Page-specific parts of the five Digital Solutions pages. All five use ONE template ("digital-solutions-service"): the same sections in the same order,
 * fed by this file (paths, situations, filters, hero labels) and by digital-content.ts (coverage, process, deliverables, sectors, why OVEEQ, FAQ, closing, related).
 * No numbers, standards names, partner levels, prices or guarantees.
 * TODO(client): confirm every line describes how OVEEQ really works.
 */

const TEMPLATE = "digital-solutions-service" as const;
const startHead = g("Where should we start?", "start", "Choose the situation that sounds most like yours.");

export const cloudServicesDs: DsPage = {
  template: TEMPLATE,
  floats: ["Workloads placed", "Costs in view", "Restore practised"], // TODO(client): confirm
  filters: {
    labels: ["Move and modernise", "Run and optimise", "Protect and reach"], // TODO(client): confirm the grouping
    // migration, cost review, productivity suites, hybrid, operations, managed, backup, virtual desktops
    map: [0, 1, 2, 0, 1, 1, 2, 2],
  },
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
  situations: {
    head: startHead,
    rows: [
      { situation: "Hardware refresh is due", start: "Migration and modernisation", questions: ["What runs on the old hardware?", "Which workloads suit the cloud?", "What must stay on site?"], get: "A view of what to move, what to keep and in what order", first: "A short review of the workloads on the ageing hardware" },
      { situation: "Cloud costs are rising", start: "Cost review and optimisation", questions: ["What do you use today?", "Which licences overlap?", "Who owns each workload?"], get: "A plain summary of where money goes and what can change", first: "A walk through your current usage and licences" },
      { situation: "The cloud is hard to run", start: "Operations and managed services", questions: ["Who looks after it now?", "What breaks most often?", "What would you like to hand over?"], get: "A way of running it that your team can follow", first: "A conversation about who does what today" },
      { situation: "Unsure about continuity", start: "Backup and recovery", questions: ["What must keep running?", "Where are copies kept?", "When did you last restore?"], get: "A backup design and a restore you have practised", first: "A list of what must come back first" },
      { situation: "People need remote access", start: "Virtual desktops and productivity suites", questions: ["Who needs access, from where?", "Which apps do they use?", "What devices are involved?"], get: "A consistent way for people to reach their work", first: "A map of who works where, and on what" },
    ],
  },
};

export const dataAnalyticsDs: DsPage = {
  template: TEMPLATE,
  floats: ["One set of numbers", "Dashboards in use", "Access you control"], // TODO(client): confirm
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
  situations: {
    head: startHead,
    rows: [
      { situation: "Reports come from spreadsheets", start: "Business intelligence and dashboards", questions: ["Who builds the reports now?", "Which numbers do people argue about?", "How often are they updated?"], get: "A first dashboard built on shared definitions", first: "A look at the reports people rely on most" },
      { situation: "Data lives in many systems", start: "Data platforms and pipelines", questions: ["Which systems hold the data?", "How clean is it?", "Who owns each source?"], get: "A plan to bring the data together", first: "A list of the systems and what each one holds" },
      { situation: "Not sure who can see what", start: "Data governance and access", questions: ["Who has access today?", "What is sensitive?", "Who decides?"], get: "A clear record of roles and access", first: "A review of current access, group by group" },
      { situation: "Teams do not use the reports", start: "Adoption and training", questions: ["What do people find hard?", "Which reports matter most?", "Who could lead?"], get: "Guides and sessions that fit your teams", first: "A short conversation with the people who use the reports" },
      { situation: "Leaders want one version of the numbers", start: "Shared definitions and a modelled data layer", questions: ["Which measures are disputed?", "Who owns each definition?", "Where is each figure calculated?"], get: "Agreed definitions that every report uses", first: "A workshop to settle the most disputed measures" }, // TODO(client): confirm
    ],
  },
};

export const cyberSoftwareDs: DsPage = {
  template: TEMPLATE,
  floats: ["Endpoints covered", "Alerts in one place", "Access controlled"], // TODO(client): confirm
  filters: {
    labels: ["Protect", "Detect", "Respond"],
    // endpoint, email, identity, DLP, monitoring, cloud, network/firewall, application
    map: [0, 0, 0, 0, 1, 1, 0, 2],
  },
  paths: {
    head: g("Choose your path", "your path", "Five directions a security software programme usually takes."), // TODO(client): confirm
    items: [
      { title: "Assess", outcome: "Clarity", text: "Find out what needs protecting and where the gaps in your current tools are." },
      { title: "Protect", outcome: "Safety", text: "Put protection on devices, email and sign-in, chosen to work together." },
      { title: "Detect", outcome: "Visibility", text: "Bring logs and alerts into one place so unusual activity can be seen." },
      { title: "Respond", outcome: "Control", text: "Agree the steps to take when something happens, and who takes them." },
      { title: "Recover", outcome: "Resilience", text: "Keep what you need to restore, and practise getting back to normal." },
    ],
  },
  situations: {
    head: startHead,
    rows: [
      { situation: "Laptops and email are the worry", start: "Endpoint and email security", questions: ["Which devices do people use?", "What reaches inboxes today?", "Who sees the alerts?"], get: "Protection set up on devices and email, with alerts reaching one place", first: "A review of devices and mail flow" },
      { situation: "We run our own security team", start: "Platform only", questions: ["Which platforms do you already run?", "What does your team want help with?", "Where would guides help most?"], get: "The platforms set up and tuned, then handed to your team to run", first: "A conversation with your security team about what they use", note: "Platform only: we set the platforms up and hand them to your team. Set-up and tuning, guides for your staff, and help when you ask." },
      { situation: "We want someone to watch it", start: "Platform with monitoring", questions: ["Who watches alerts today?", "What should happen when one fires?", "Who must be told?"], get: "The platforms set up, with people reviewing what they report and agreed steps when something happens", first: "A discussion of what should be watched and by whom", note: "Platform with monitoring: set-up and tuning, alerts reviewed by people, and agreed steps when something happens.", link: "/services/professional-services/security-ops" }, // TODO(client): confirm what OVEEQ offers
      { situation: "Too many passwords and too much access", start: "Identity and privileged access", questions: ["How do people sign in now?", "Who has special access?", "Which systems matter most?"], get: "One identity platform and clear rules on who may reach what", first: "A list of the systems people sign in to" },
      { situation: "We cannot see what is happening", start: "Monitoring and SIEM", questions: ["Where do logs sit today?", "Who reads them?", "What would you want flagged?"], get: "Logs connected to one platform, with unusual activity visible", first: "A map of where your logs are kept" },
    ],
  },
};

export const collaborationDs: DsPage = {
  template: TEMPLATE,
  floats: ["Rooms that just join", "Calls and chat together", "Teams using it"], // TODO(client): confirm
  paths: {
    head: g("Choose your path", "your path", "Five directions a collaboration programme usually takes."), // TODO(client): confirm
    items: [
      { title: "Meet", outcome: "Presence", text: "Rooms, cameras and displays that join a call without fuss." },
      { title: "Call", outcome: "Reach", text: "Calling and contact handling that work the same from any place." },
      { title: "Share", outcome: "Access", text: "Files and chat in one place, with sign-in and access that make sense." },
      { title: "Work together", outcome: "Momentum", text: "Shared spaces and tools so teams can finish things together." },
      { title: "Adopt", outcome: "Comfort", text: "Guides and sessions that help people feel at ease with the tools." },
    ],
  },
  situations: {
    head: startHead,
    rows: [
      { situation: "One shared meeting room", start: "Room systems", questions: ["How many people meet there?", "Which platform do you call on?", "What goes wrong today?"], get: "Cameras, audio and displays that join a call with one touch", first: "A visit to the room, or a photo of it", note: "The meeting room: room systems, cameras and audio, and one-touch joining." },
      { situation: "Everyone is at a desk", start: "Meetings, calling and chat", questions: ["Where do people work from?", "Which tools do they use now?", "How do they sign in?"], get: "Calls, chat and files that work the same from any place", first: "A look at how people work day to day", note: "Everyone's desk: meetings and calling, chat and files, and sign-in and access." },
      { situation: "Customers phone us", start: "Contact centre", questions: ["How many people take calls?", "Where do calls come in?", "What do agents need on screen?"], get: "A way of handling customer calls that agents can follow", first: "A conversation about how calls flow today" },
      { situation: "It is rolled out but nobody uses it", start: "Adoption", questions: ["What do people find hard?", "Who could lead in each team?", "Which habits would you like to change?"], get: "Guides and sessions that fit your teams", first: "A short chat with a few of the people who use it" },
      { situation: "Files and chat are scattered", start: "Productivity and digital workplace", questions: ["Where do files live now?", "Which chat tools are in use?", "Who needs access to what?"], get: "One place for files and chat, with access that makes sense", first: "A list of the places work is kept today" },
    ],
  },
};

export const systemIntegrationDs: DsPage = {
  template: TEMPLATE,
  floats: ["Data entered once", "Old and new together", "Access checked"], // TODO(client): confirm
  integration: { core: "Integration layer", nodes: ["ERP", "Applications", "Data", "Identity", "Legacy"], tags: ["Finance", "Operations", "Reporting tools", "Customer systems", "Messaging"] },
  paths: {
    head: g("Choose your path", "your path", "Five directions an integration programme usually takes."), // TODO(client): confirm
    items: [
      { title: "Discover", outcome: "Clarity", text: "List what you run, who owns it and what it depends on, starting with the core business system." },
      { title: "Map", outcome: "Understanding", text: "Trace where information starts, where it goes and why, between your applications." },
      { title: "Connect", outcome: "Flow", text: "Create the interfaces and middleware in agreed stages, so shared data stays consistent." },
      { title: "Test", outcome: "Confidence", text: "Check each connection with real data and your team, including who may see what." },
      { title: "Support", outcome: "Continuity", text: "Document everything, including links to older systems, and stay available." },
    ],
  },
  situations: {
    head: startHead,
    rows: [
      { situation: "The core system does not talk to the others", start: "ERP and application integration", questions: ["Which system is the core?", "What must it share, and with whom?", "Who owns each connection?"], get: "A plan for connecting the core system in agreed stages", first: "A list of the systems and what each depends on" },
      { situation: "Figures are copied between screens", start: "Shared data flows", questions: ["Where is each figure entered?", "Where is it copied to?", "Which copies disagree?"], get: "Data entered once and shared, with one consistent set of numbers", first: "A trace of one figure from entry to report", note: "Before: figures copied between screens and several versions of the same data. After: data entered once and shared, and one consistent set of numbers." },
      { situation: "An old system cannot be replaced yet", start: "Links to older systems", questions: ["What does the old system hold?", "Who depends on it?", "What must keep working?"], get: "Old and new systems working together while you decide what is next", first: "A review of what the older system does and who uses it", note: "Older systems no longer need to be kept apart: they work together with the new ones." },
      { situation: "It is unclear who may see what", start: "Identity and sign-in", questions: ["How do people sign in to each system?", "Who has access to which data?", "Who decides?"], get: "Sign-in and access that are consistent across connected systems", first: "A check of how access is set up in each system" },
      { situation: "A new application is on the way", start: "Interfaces and messaging", questions: ["What will it need from other systems?", "What will it send back?", "Who will run it?"], get: "Interfaces designed before the application goes live", first: "A conversation about what the new application must connect to" },
    ],
  },
};
