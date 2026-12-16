import type { DeployHead } from "@/lib/content/types";
import { deployPage } from "./deploy-content";

/**
 * Content for the shared service-page layout (components/services/deployment) of the five Digital Solutions services.
 * Original wording; no numbers, standards names, certifications, partner levels, SLAs, prices or client names.
 * TODO(client): confirm every line describes how OVEEQ really works, the sector list, and the "why OVEEQ" statements.
 * TODO(client): vendor support is thin for Data Analytics & AI Platforms and System Integration (their brand files say little about these areas): confirm which brands to show.
 */
const g = (title: string, highlight: string, paragraph?: string): DeployHead => ({ title, highlight, paragraph });

const sectors = [
  { scene: "government", title: "Government", text: "Platforms that are documented, access-controlled and easy to hand over between teams." },
  { scene: "education", title: "Education", text: "Tools for many users at once, from staff and teachers to students on their own devices." },
  { scene: "healthcare", title: "Healthcare", text: "Careful handling of sensitive information that people still need to reach quickly." },
  { scene: "finance", title: "Finance", text: "A methodical approach to data that must be protected, traceable and recoverable." },
  { scene: "hospitality", title: "Hospitality", text: "Systems that connect front-of-house and back-office work across busy sites." },
  { scene: "retail", title: "Retail and manufacturing", text: "One consistent set of platforms across branches, warehouses and production areas." },
] as const;
const S = [...sectors] as unknown as NonNullable<Parameters<typeof deployPage>[0]["sectors"]>;

/* ------------------------------------------------------------------------------ Cloud Services */
export const cloudServicesDeploy = deployPage({
  scene: "cloud",
  sceneLabel: "A cloud above connected servers, with a shield and a checklist",
  sectors: S,
  callouts: ["Public · private · hybrid", "Chosen to fit", "One accountable team"], // TODO(client): confirm
  brands: g("Platforms we plan around", "plan around", "We recommend what fits your workloads, and tell you plainly when a simpler option will do."),
  why: {
    head: g("Why the platform should follow the workload", "follow the workload"),
    paragraphs: [
      "Cloud works best when each workload goes where it suits: some belong in a public cloud, some stay on your own hardware, and many sit in between. Choosing the platform first, and fitting workloads to it later, is how projects become expensive and hard to run.",
      "We start from what you run and how people use it, then recommend the platform, the licensing model and the design that match. You see how it is put together before anything is bought.",
    ],
    quick: { question: "What is the difference between public, private and hybrid cloud?", answer: "Public cloud is shared infrastructure run by a provider. Private cloud is dedicated to your organisation, on your premises or hosted. Hybrid joins the two, so each workload sits where it fits best." },
    blocks: [
      { icon: "cloud", title: "Fit before platform", text: "Workloads are matched to the environment that suits them." },
      { icon: "running-cost", title: "Costs you can read", text: "Licensing and running costs explained in plain terms." },
      { icon: "shield", title: "Security in the design", text: "Access, data location and protection planned with the platform." },
      { icon: "growth", title: "Room to change", text: "A design that can grow or shift without starting again." },
    ],
  },
  solutions: {
    head: g("What cloud services cover", "cloud services cover", "Eight areas that make up a practical cloud programme. Choose one or combine several."),
    items: [
      { scene: "cloud", title: "Cloud migration and modernisation", summary: "Move workloads to the right environment, and update them where it helps.", checks: ["Assessment of what to move", "Ordered, tested moves", "Updating older applications"] },
      { scene: "running-cost", title: "Cost review and optimisation", summary: "See what you use, what you pay for and where it can be trimmed.", checks: ["Usage and licence review", "Right-sizing suggestions", "A plain-language summary"] },
      { scene: "team", title: "Productivity and collaboration suites", summary: "Cloud-based mail, files and meetings set up for how your teams work.", checks: ["Mail and file sharing", "Sign-in and access", "Moving existing data"] },
      { scene: "layers", title: "Hybrid cloud", summary: "Link your own systems and cloud platforms so they behave as one.", checks: ["Secure connectivity", "Shared identity", "Workload placement"] },
      { scene: "assess", title: "Cloud operations and monitoring", summary: "Keep an eye on how cloud workloads perform and what they cost.", checks: ["Health and usage views", "Alerts that matter", "Regular reviews"] },
      { scene: "support", title: "Managed cloud services", summary: "Hand the everyday running of a cloud environment to a team that knows it.", checks: ["Routine maintenance", "A named contact", "Changes agreed with you"] },
      { scene: "storage", title: "Cloud backup and recovery", summary: "Keep copies of cloud and on-site data that you can restore when needed.", checks: ["Backup design", "Restore practice", "Where copies are kept"] },
      { scene: "network", title: "Virtual desktops", summary: "Give people a consistent desktop they can reach from different places.", checks: ["Desktop and app delivery", "Access from varied devices", "Central management"] },
    ],
  },
  approach: {
    head: g("Our approach: understand, assess, design, move", "understand, assess, design, move"),
    steps: [
      { icon: "assess", title: "Understand", text: "We learn what you run, who uses it and what is changing." },
      { icon: "tested", title: "Assess", text: "We look at each workload and what it depends on." },
      { icon: "architect", title: "Design", text: "We shape the architecture, access and controls." },
      { icon: "deploy", title: "Move and run", text: "We migrate in steps, check each one, then help you operate." },
    ],
  },
  steps: {
    head: g("How a cloud project runs", "a cloud project runs", "Five steps from first conversation to a running platform. The order and pace are agreed with you."),
    items: [
      { title: "Understand context", text: "Your goals, your systems and the constraints we must respect." },
      { title: "Assess workloads", text: "What can move, what should stay and what needs work first." },
      { title: "Design architecture and controls", text: "How it fits together, who can reach what and how it is protected." },
      { title: "Migrate and validate in waves", text: "Move a group, check it with your team, then the next." },
      { title: "Operate and optimise", text: "Run it day to day and keep tuning what you see." },
    ],
    note: "Each wave is checked with your team before the next begins.",
  },
  receive: {
    head: g("What you receive", "you receive"),
    items: [
      { icon: "assess", title: "Workload assessment", text: "A written view of what you run and where it fits." },
      { icon: "architect", title: "Target architecture", text: "A plain diagram and explanation of the design." },
      { icon: "schedule", title: "Migration plan", text: "The order of moves and who does what." },
      { icon: "running-cost", title: "Cost summary", text: "Licensing and running costs in terms you can compare." },
      { icon: "doc", title: "Handover documents", text: "What was built, how it is run and who to ask." },
      { icon: "support", title: "Follow-up support", text: "Help with questions after the platform is live." },
    ],
  },
  tags: ["Migration", "Hybrid", "Licensing", "Operations"],
  closing: { head: g("Ready to plan your cloud move?", "your cloud move"), tag: "Talk to our team" },
  related: ["cyber-software", "system-integration", "collaboration"],
  faq: [
    { question: "Do we have to move everything to the cloud?", answer: "No. Many organisations keep some workloads on their own systems. We recommend what suits each one and explain why." },
    { question: "How do you choose between platforms?", answer: "We start from your workloads, your people and your existing systems, then compare options on fit, cost and how easy they are to run." },
    { question: "Is licensing part of the service?", answer: "We can advise on and arrange licensing as part of a project, or you can keep it separate. We agree this at the start." }, // TODO(client): confirm
    { question: "How do you protect our data during a move?", answer: "We plan access, copies and the order of moves in advance, and check each step with your team before the next." },
    { question: "Can you run the cloud environment for us?", answer: "Yes, as a managed arrangement or as help when you need it. We agree which suits you." }, // TODO(client): confirm
    { question: "What happens after go-live?", answer: "We stay available for questions, review how things are running and help you adjust as your needs change." },
  ],
});

/* ------------------------------------------------------------------------------ Cybersecurity Software */
export const cyberSoftwareDeploy = deployPage({
  scene: "cyber",
  sceneLabel: "A shield and padlock surrounded by protected devices and linked tools",
  sectors: S,
  callouts: ["Selected to work together", "Security built in", "One accountable team"], // TODO(client): confirm
  brands: g("Security platforms we work with", "we work with", "We choose between them on fit, and recommend one stack rather than a pile of separate tools."),
  why: {
    head: g("Why security tools work better as a stack", "as a stack"),
    paragraphs: [
      "Security products do their best work when they share information: the endpoint tool knows what the email filter saw, and the monitoring platform sees both. Tools bought one at a time often leave gaps between them.",
      "We help you choose software that fits your environment, set it up so the pieces cooperate, and keep it tuned. The aim is protection your team can understand and manage.",
    ],
    quick: { question: "What is cybersecurity software?", answer: "The programs that protect devices, email, accounts and data, and that watch for signs of attack. Common parts are endpoint protection, email security, identity controls and monitoring." },
    blocks: [
      { icon: "layers", title: "Pieces that cooperate", text: "Tools chosen and set up to share what they learn." },
      { icon: "security", title: "Coverage without gaps", text: "Devices, email, accounts and data considered together." },
      { icon: "doc", title: "Clear for your team", text: "Dashboards and reports people can act on." },
      { icon: "vendor", title: "Fit over brand", text: "We recommend what suits you, not what one vendor sells." },
    ],
  },
  solutions: {
    head: g("What our security software covers", "security software covers", "Eight areas that make up a practical security stack."),
    items: [
      { scene: "security", title: "Endpoint protection", summary: "Protect laptops, desktops and servers, and spot unusual behaviour on them.", checks: ["Detection and response tools", "Device control", "Central management"] },
      { scene: "comms", title: "Email security", summary: "Filter out phishing and unwanted mail before it reaches people.", checks: ["Anti-phishing", "Attachment and link checks", "Policies by group"] },
      { scene: "shield", title: "Identity and privileged access", summary: "Control who can sign in, and what administrators can do.", checks: ["Sign-in protection", "Admin account control", "Access reviews"] },
      { scene: "doc", title: "Data loss prevention", summary: "Reduce the chance that sensitive data leaves by mistake.", checks: ["Rules for sensitive data", "Alerts on risky sharing", "Guidance for staff"] }, // TODO(client): confirm vendor support
      { scene: "assess", title: "Security monitoring", summary: "Bring logs together so events can be seen in context.", checks: ["Log collection", "Alerting", "Reports for review"] }, // TODO(client): confirm vendor support
      { scene: "cloud", title: "Cloud security", summary: "Protect the cloud services and data your teams rely on.", checks: ["Cloud account settings", "Workload protection", "Visibility across services"] },
      { scene: "network", title: "Network and firewall software", summary: "Manage the software that guards your network edges and traffic.", checks: ["Policy management", "Updates and tuning", "Reporting"] },
      { scene: "architect", title: "Application security", summary: "Protect the web applications your organisation runs or uses.", checks: ["Web application filtering", "Policy tuning", "Regular reviews"] },
    ],
  },
  approach: {
    head: g("Our approach: assess, strengthen, monitor, respond", "assess, strengthen, monitor, respond"),
    steps: [
      { icon: "assess", title: "Assess", text: "We look at what you run and the protection you already have." },
      { icon: "shield", title: "Strengthen", text: "We choose and set up tools to close the gaps." },
      { icon: "tested", title: "Monitor", text: "We make sure someone can see and review what the tools report." },
      { icon: "support", title: "Respond", text: "We agree what happens when an alert needs action." },
    ],
  },
  steps: {
    head: g("How a security software project runs", "a security software project runs", "Five steps from review to a working, understood stack."),
    items: [
      { title: "Assess", text: "What you protect today and where the gaps are." },
      { title: "Strengthen", text: "Select and deploy the tools that close them." },
      { title: "Monitor", text: "Connect reporting so activity can be seen in one place." },
      { title: "Defend", text: "Tune settings and agree how alerts are handled." },
      { title: "Recover", text: "Check how you would restore normal work after an incident." },
    ],
    note: "Monitoring can be run by your own team, or with us through Security Operations.", // TODO(client): confirm what OVEEQ offers
  },
  receive: {
    head: g("What you receive", "you receive"),
    items: [
      { icon: "assess", title: "Protection review", text: "A written view of what is covered and what is not." },
      { icon: "architect", title: "Recommended stack", text: "The tools we propose, and why they fit." },
      { icon: "deploy", title: "Configured platforms", text: "Software installed and set up for your environment." },
      { icon: "doc", title: "Dashboards and reports", text: "Views your team can read and act on." },
      { icon: "team", title: "Staff guidance", text: "Short guidance on what the tools mean for daily work." },
      { icon: "support", title: "Follow-up support", text: "Help with questions and tuning after go-live." },
    ],
  },
  tags: ["Endpoints", "Email", "Identity", "Monitoring"],
  closing: { head: g("Ready to review your security software?", "your security software"), tag: "Talk to our team" },
  related: ["cloud-services", "collaboration", "system-integration"],
  faq: [
    { question: "Do we need all eight areas?", answer: "No. We start from your risks and what you already have, and recommend the areas that matter most." },
    { question: "Can you work with tools we already own?", answer: "Yes. We review what is in place and only suggest changes where they help." },
    { question: "Is the software managed by you or by us?", answer: "Either. Some organisations run it themselves, others ask us to help. We agree the arrangement with you." }, // TODO(client): confirm
    { question: "How is this different from Security Operations?", answer: "Security software is the tools. Security Operations is people watching what the tools report. Many organisations use both." },
    { question: "Will it slow our people down?", answer: "We tune settings with your teams so protection stays in the background wherever possible." },
    { question: "What support do we get afterwards?", answer: "Help with questions, tuning and changes as your environment grows." },
  ],
});

/* ------------------------------------------------------------------------------ Collaboration Platforms */
export const collaborationDeploy = deployPage({
  scene: "collab",
  sceneLabel: "Chat bubbles, a video call window and a shared document connected together",
  sectors: S,
  callouts: ["Meet · share · decide", "Set up for how you work", "One accountable team"], // TODO(client): confirm
  brands: g("Platforms we set up", "we set up", "We choose between them on how your teams really work."),
  why: {
    head: g("Why collaboration tools need setting up well", "setting up well"),
    paragraphs: [
      "Most organisations already own tools for meetings, chat and files. The difficulty is that they are set up differently by each team, so people duplicate effort and lose track of where things live.",
      "We configure one coherent set of tools around the way your teams meet, share and decide, and we help people get used to it. The result is fewer places to look and fewer things to explain.",
    ],
    quick: { question: "What is a collaboration platform?", answer: "A set of tools for messaging, meetings, calls and shared files that lets teams work together whether they are in the same room or not." },
    blocks: [
      { icon: "team", title: "One place to work", text: "Chat, meetings and files that fit together." },
      { icon: "reuse", title: "Less duplication", text: "Fewer copies and fewer tools doing the same job." },
      { icon: "comms", title: "Rooms that just work", text: "Meeting rooms and devices that join calls without fuss." },
      { icon: "growth", title: "Habits that stick", text: "Guidance so teams actually use what is set up." },
    ],
  },
  solutions: {
    head: g("What collaboration platforms cover", "collaboration platforms cover", "Six areas that make up a connected way of working."),
    items: [
      { scene: "comms", title: "Unified communication and meetings", summary: "Calls, chat and video in a single, consistent experience.", checks: ["Meetings and calling", "Chat and channels", "Guest access"] },
      { scene: "layers", title: "Productivity suites", summary: "Mail, documents and files set up for how teams share.", checks: ["Mail and calendar", "Shared files", "Sign-in and access"] },
      { scene: "team", title: "Digital workplace and intranet", summary: "A single starting point for news, tools and shared information.", checks: ["Home page and news", "Links to key tools", "Simple publishing"] },
      { scene: "support", title: "Contact-centre and telephony platforms", summary: "Handle customer and internal calls on a platform your teams can manage.", checks: ["Call routing", "Agent tools", "Reports for supervisors"] },
      { scene: "network", title: "Meeting-room and device integration", summary: "Rooms, cameras and displays that connect to your meetings cleanly.", checks: ["Room systems", "Cameras and audio", "One-touch joining"] },
      { scene: "doc", title: "Adoption and training", summary: "Help people get comfortable so the tools are really used.", checks: ["Short guides", "Sessions for teams", "Questions answered"] },
    ],
  },
  approach: {
    head: g("Our approach: listen, choose, set up, support", "listen, choose, set up, support"),
    steps: [
      { icon: "assess", title: "Listen", text: "We learn how your teams meet, share and decide today." },
      { icon: "architect", title: "Choose", text: "We recommend tools that suit those habits." },
      { icon: "deploy", title: "Set up", text: "We configure the platform, access and rooms." },
      { icon: "support", title: "Support", text: "We help people adopt it and answer questions." },
    ],
  },
  steps: {
    head: g("How a collaboration project runs", "a collaboration project runs", "Five steps from first conversation to teams working together."),
    items: [
      { title: "Listen", text: "How teams meet, share and decide today, and where things get stuck." },
      { title: "Choose", text: "Pick tools that fit, with a clear reason for each." },
      { title: "Set up", text: "Configure accounts, access, rooms and links to your other systems." },
      { title: "Train", text: "Short guides and sessions, starting with a pilot group." },
      { title: "Support", text: "Bring everyone across, and stay available for questions." },
    ],
    note: "A pilot group tries each change before it reaches everyone.",
  },
  receive: {
    head: g("What you receive", "you receive"),
    items: [
      { icon: "assess", title: "Working-style review", text: "A short summary of how your teams collaborate today." },
      { icon: "architect", title: "Recommended platform set", text: "The tools we propose and why." },
      { icon: "deploy", title: "Configured platforms", text: "Accounts, channels, rooms and access set up." },
      { icon: "doc", title: "Guides for staff", text: "Plain, short guidance for everyday use." },
      { icon: "team", title: "Training sessions", text: "Sessions for teams and for administrators." },
      { icon: "support", title: "Follow-up support", text: "Help with questions and changes afterwards." },
    ],
  },
  tags: ["Meetings", "Files", "Calling", "Rooms"],
  closing: { head: g("Ready to help your teams work together?", "work together"), tag: "Talk to our team" },
  related: ["cloud-services", "system-integration", "cyber-software"],
  faq: [
    { question: "Do we have to replace the tools we already use?", answer: "Not necessarily. We review what you have and only suggest changes where they would help." },
    { question: "Can you set up meeting rooms as well?", answer: "Yes. We can plan and connect room systems, cameras and audio so they join meetings reliably." },
    { question: "Do you cover phone systems?", answer: "Yes. Telephony and contact-centre platforms are part of this service where they suit your needs." }, // TODO(client): confirm
    { question: "How do you get people to use the new tools?", answer: "We pilot with a group, share short guides, run sessions and stay available for questions." },
    { question: "Is it secure?", answer: "Access and sharing settings are planned together with the platform. We explain the choices in plain terms." },
    { question: "What support is there after rollout?", answer: "Help with questions, changes and new teams as your organisation grows." },
  ],
});

/* ------------------------------------------------------------------------------ Data Analytics & AI Platforms */
export const dataAnalyticsDeploy = deployPage({
  scene: "data",
  sceneLabel: "A dashboard with charts, connected to data sources and a lightbulb",
  sectors: S,
  callouts: ["Data · insight · decisions", "Plain-language reports", "One accountable team"], // TODO(client): confirm
  brands: g("Platforms we work with", "we work with", "We recommend what suits your data and your people."), // TODO(client): confirm which brands to show for this service
  why: {
    head: g("Why analytics starts with the data you already have", "the data you already have"),
    paragraphs: [
      "Most organisations already produce plenty of data. What is missing is a trustworthy way to bring it together, so people looking at a report are looking at the same numbers.",
      "We help you choose analytics and AI-assisted tools that fit your data and your teams, connect them to the sources you already use, and make sure people know how to read what they see.",
    ],
    quick: { question: "What is a data analytics platform?", answer: "Software that gathers data from your systems, prepares it and presents it as reports and dashboards, sometimes with AI-assisted features that help people explore it." },
    blocks: [
      { icon: "layers", title: "One version of the numbers", text: "Reports drawn from the same, shared data." },
      { icon: "assess", title: "Clear for decision-makers", text: "Dashboards designed around the questions people ask." },
      { icon: "shield", title: "Access under control", text: "Who can see which data is planned in advance." },
      { icon: "growth", title: "Room to grow", text: "Start with one report and build from there." },
    ],
  },
  solutions: {
    head: g("What analytics and AI platforms cover", "analytics and AI platforms cover", "Six areas that turn operational data into something people can use."),
    items: [
      { scene: "assess", title: "Business intelligence and dashboards", summary: "Reports and dashboards built around the questions your teams ask.", checks: ["Dashboard design", "Self-service reports", "Shared definitions"] },
      { scene: "storage", title: "Data platforms and pipelines", summary: "Bring data from different systems into a place it can be used.", checks: ["Connecting sources", "Preparing data", "Scheduled updates"] },
      { scene: "growth", title: "AI-assisted analytics", summary: "Tools that help people explore data and spot patterns.", checks: ["Guided exploration", "Pattern spotting", "Review by people"] }, // TODO(client): confirm
      { scene: "shield", title: "Data governance and access", summary: "Decide who may see and change which data.", checks: ["Roles and access", "Data ownership", "Simple rules"] },
      { scene: "doc", title: "Reporting and decision support", summary: "Regular reports that support meetings and decisions.", checks: ["Recurring reports", "Summaries for leaders", "Export and sharing"] },
      { scene: "team", title: "Adoption and training", summary: "Help people feel confident reading and using the data.", checks: ["Short guides", "Sessions for teams", "Questions answered"] },
    ],
  },
  approach: {
    head: g("Our approach: understand, choose, connect, adopt", "understand, choose, connect, adopt"),
    steps: [
      { icon: "assess", title: "Understand", text: "We learn which decisions you want data to support." },
      { icon: "architect", title: "Choose", text: "We recommend tools that fit your data and teams." },
      { icon: "deploy", title: "Connect", text: "We link the sources and build the first reports." },
      { icon: "support", title: "Adopt", text: "We help people use the reports and ask for more." },
    ],
  },
  steps: {
    head: g("How an analytics project runs", "an analytics project runs", "Five steps from first question to reports people use."),
    items: [
      { title: "Agree the questions", text: "Which decisions the data should help with." },
      { title: "Review the data", text: "Where it lives, how clean it is and who owns it." },
      { title: "Choose the platform", text: "Pick tools that fit, with a clear reason." },
      { title: "Build the first reports", text: "Start small, test with real users, then extend." },
      { title: "Train and support", text: "Show teams how to read and use what is built." },
    ],
    note: "We start with one report so the approach is proven before it grows.",
  },
  receive: {
    head: g("What you receive", "you receive"),
    items: [
      { icon: "assess", title: "Data review", text: "A written view of your sources and gaps." },
      { icon: "architect", title: "Platform recommendation", text: "The tools we propose and why they fit." },
      { icon: "deploy", title: "First dashboards", text: "Reports built with your own data." },
      { icon: "shield", title: "Access rules", text: "A clear record of who sees what." },
      { icon: "doc", title: "Guides for users", text: "Short, plain guidance on reading the reports." },
      { icon: "support", title: "Follow-up support", text: "Help as your questions and data grow." },
    ],
  },
  tags: ["Reports", "Dashboards", "Governance", "Adoption"],
  closing: { head: g("Ready to turn your data into decisions?", "into decisions"), tag: "Talk to our team" },
  related: ["system-integration", "cloud-services", "collaboration"],
  faq: [
    { question: "Do we need a lot of data to start?", answer: "No. We usually begin with one question and the data that already answers it." },
    { question: "Can you work with the systems we already have?", answer: "Yes. We connect to the sources you use today and only suggest new ones where they help." },
    { question: "What does AI-assisted analytics mean here?", answer: "Features that help people explore and summarise data. People still review and decide." }, // TODO(client): confirm
    { question: "How do you control who sees what?", answer: "We plan roles and access with you before building, and record the decisions." },
    { question: "Will our teams need training?", answer: "A little. We provide short guides and sessions so people feel confident with the reports." },
    { question: "What support is there afterwards?", answer: "Help with questions, new reports and changes as your needs grow." },
  ],
});

/* ------------------------------------------------------------------------------ System Integration */
export const systemIntegrationDeploy = deployPage({
  scene: "integration",
  sceneLabel: "Several applications joined through a central integration layer",
  sectors: S,
  callouts: ["Discover · connect · hand over", "Systems that share data", "One accountable team"], // TODO(client): confirm
  brands: g("Platforms we connect", "we connect", "We work with the platforms you already run, and recommend others only where they help."), // TODO(client): confirm which brands to show for this service
  why: {
    head: g("Why connected systems save more than new ones", "connected systems"),
    paragraphs: [
      "When applications do not talk to each other, people become the connection: they copy figures between screens, reconcile spreadsheets and chase the latest version. It is slow and invites mistakes.",
      "We map how data moves between your systems, then connect them through a clear integration layer so each fact is entered once and used wherever it is needed.",
    ],
    quick: { question: "What is system integration?", answer: "Connecting separate applications so they exchange data automatically, using interfaces, middleware or bridges to older systems." },
    blocks: [
      { icon: "reuse", title: "Enter data once", text: "One source feeding every system that needs it." },
      { icon: "tested", title: "Fewer manual errors", text: "Less copying between screens and files." },
      { icon: "layers", title: "Old and new together", text: "Bridges let legacy systems keep working alongside new ones." },
      { icon: "assess", title: "Visible connections", text: "Monitoring so you can see how data is flowing." },
    ],
  },
  solutions: {
    head: g("What system integration covers", "system integration covers", "Six areas that make up a connected set of applications."),
    items: [
      { scene: "layers", title: "ERP integration", summary: "Connect your business-management system with the tools around it.", checks: ["Finance and operations links", "Master data sharing", "Planned interfaces"] },
      { scene: "architect", title: "API development", summary: "Interfaces that let your applications exchange information safely.", checks: ["Interface design", "Access control", "Documentation"] },
      { scene: "network", title: "Middleware configuration", summary: "A layer that routes and translates data between applications.", checks: ["Message routing", "Data translation", "Error handling"] },
      { scene: "reuse", title: "Legacy system bridging", summary: "Keep older systems useful by connecting them to newer ones.", checks: ["Bridges to older systems", "Gradual replacement", "Fewer manual steps"] },
      { scene: "storage", title: "Data synchronisation", summary: "Keep shared information consistent across applications.", checks: ["Scheduled and live updates", "Conflict rules", "Checks on results"] },
      { scene: "assess", title: "Monitoring of integrations", summary: "See when a connection is healthy and when it needs attention.", checks: ["Health views", "Alerts that matter", "Regular reviews"] },
    ],
  },
  approach: {
    head: g("Our approach: discover, map, connect, hand over", "discover, map, connect, hand over"),
    steps: [
      { icon: "assess", title: "Discover", text: "We list the systems you use and who relies on them." },
      { icon: "architect", title: "Map", text: "We trace how data moves between them today." },
      { icon: "deploy", title: "Connect", text: "We build and test the connections in agreed steps." },
      { icon: "handover", title: "Hand over", text: "We document everything and support your team." },
    ],
  },
  steps: {
    head: g("How an integration project runs", "an integration project runs", "Five steps from a list of systems to connections your team can look after."),
    items: [
      { title: "Discover systems", text: "What you run, who owns it and what it depends on." },
      { title: "Map data flows", text: "Where information starts, where it goes and why." },
      { title: "Build and connect", text: "Create the interfaces and middleware in agreed stages." },
      { title: "Test", text: "Check each connection with real data and your team." },
      { title: "Hand over and support", text: "Document it, explain it and stay available." },
    ],
    note: "Each connection is tested with real data before it goes live.",
  },
  receive: {
    head: g("What you receive", "you receive"),
    items: [
      { icon: "assess", title: "Systems inventory", text: "A written list of your systems and their owners." },
      { icon: "architect", title: "Data-flow map", text: "A diagram of how information moves." },
      { icon: "deploy", title: "Working connections", text: "Interfaces and middleware, built and tested." },
      { icon: "tested", title: "Test results", text: "A record of what was checked and what passed." },
      { icon: "doc", title: "Documentation", text: "How each connection works and who to ask." },
      { icon: "support", title: "Follow-up support", text: "Help when systems change or new ones arrive." },
    ],
  },
  tags: ["ERP", "APIs", "Middleware", "Legacy"],
  closing: { head: g("Ready to connect your systems?", "connect your systems"), tag: "Talk to our team" },
  related: ["cloud-services", "data-analytics", "cyber-software"],
  faq: [
    { question: "Do we need to replace our older systems?", answer: "Not necessarily. Bridges let older systems keep working while you decide what to change." },
    { question: "Which systems can you connect?", answer: "That depends on what you run. We review your systems first and tell you plainly what is practical." },
    { question: "Will integration disrupt our daily work?", answer: "We plan changes in stages and test each connection before it goes live, so day-to-day work carries on." },
    { question: "Who looks after the connections afterwards?", answer: "You can, with our documentation, or we can help on an ongoing basis. We agree this at the start." }, // TODO(client): confirm
    { question: "How is data kept secure between systems?", answer: "Access and data movement are planned with the design, and we explain the choices in plain terms." },
    { question: "How long does it take?", answer: "It depends on how many systems are involved. We agree a plan with you once we have mapped them." },
  ],
});
