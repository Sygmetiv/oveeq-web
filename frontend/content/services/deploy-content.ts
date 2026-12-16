import type { DeployHead, DeploymentPage, DeploySceneKey, Faq } from "@/lib/content/types";

/**
 * Content for the shared deployment-style page layout (components/services/deployment) of the other Professional services.
 * Text that is the same everywhere (sectors, why OVEEQ, closing, next steps) lives here once; each service supplies the rest.
 * No numbers, durations, SLAs, certifications or client names.
 * TODO(client): confirm every line below describes how OVEEQ really works, the sector list, and the "why OVEEQ" statements.
 */
const head = (title: string, highlight: string, paragraph?: string): DeployHead => ({ title, highlight, paragraph });
type Scene = Exclude<DeploySceneKey, "hero">;

export type DeploySpec = {
  /** Optional hero photo shown in place of the drawn scene */
  image?: NonNullable<DeploymentPage["hero"]["image"]>;
  /** Drawn hero scene for pages without a photo */
  scene?: NonNullable<DeploymentPage["hero"]["scene"]>;
  sceneLabel?: string;
  /** Replaces the default sector list */
  sectors?: { scene: Scene; title: string; text: string }[];
  callouts: [string, string, string];
  brands: DeployHead;
  why: { head: DeployHead; paragraphs: [string, string]; quick: { question: string; answer: string }; blocks: { icon: Scene; title: string; text: string }[] };
  solutions: { head: DeployHead; items: { scene: Scene; title: string; summary: string; checks: [string, string, string]; link?: string }[] };
  approach: { head: DeployHead; steps: { icon: Scene; title: string; text: string }[] };
  steps: { head: DeployHead; items: { title: string; text: string }[]; note: string };
  receive: { head: DeployHead; items: { icon: Scene; title: string; text: string }[] };
  /** Four short topics shown as tags on the sector cards */
  tags: [string, string, string, string];
  closing: { head: DeployHead; tag: string };
  related: string[];
  faq: Faq["items"];
};

export function deployPage(s: DeploySpec): DeploymentPage {
  const t = s.tags;
  const sectors: { scene: Scene; title: string; text: string }[] = s.sectors ?? [
    { scene: "government", title: "Government", text: "Careful, well-documented work for public-facing and back-office teams." },
    { scene: "education", title: "Education", text: "Support that copes with many users across schools and campuses." },
    { scene: "healthcare", title: "Healthcare", text: "Handled with care for sensitive records that people need quickly." },
    { scene: "finance", title: "Finance", text: "A methodical approach for data that must be protected and recoverable." },
    { scene: "hospitality", title: "Hospitality", text: "Work planned around busy, always-on guest and staff operations." },
    { scene: "retail", title: "Retail and manufacturing", text: "One consistent approach across branches, sites and floors." },
  ];
  return {
    hero: {
      image: s.image,
      callouts: [
        { icon: "layers", label: s.callouts[0] },
        { icon: "doc", label: s.callouts[1] },
        { icon: "team", label: s.callouts[2] },
      ],
      callback: "Request a callback",
      whatsapp: "Chat on WhatsApp",
      sceneLabel: s.sceneLabel ?? "Server racks, network links, a security shield and a checklist, drawn as one connected environment",
      scene: s.scene,
    },
    brands: s.brands,
    why: { head: s.why.head, paragraphs: [...s.why.paragraphs], quick: { label: "Quick answer", ...s.why.quick }, blocks: s.why.blocks },
    solutions: s.solutions,
    approach: s.approach,
    steps: s.steps,
    receive: s.receive,
    industries: {
      head: head("Built around how your sector works", "your sector works"),
      items: sectors.map((x, i) => ({ ...x, tags: [t[i % 4], t[(i + 1) % 4]] })), // TODO(client): confirm which sectors OVEEQ serves
    },
    whyOveeq: {
      head: head("Why work with OVEEQ", "work with OVEEQ"),
      items: [
        { icon: "team", title: "A Riyadh-based team", text: "People close to you, who can meet and talk things through." }, // TODO(client): confirm
        { icon: "doc", title: "Plain language, written down", text: "We explain what we find and what we recommend, and leave it in writing." },
        { icon: "vendor", title: "Independent of any one vendor", text: "We recommend what fits your needs, not what a single brand sells." }, // TODO(client): confirm
        { icon: "schedule", title: "Scope agreed before work starts", text: "You know what is included, and what is not, from the beginning." },
      ],
    },
    closing: {
      head: s.closing.head,
      tag: s.closing.tag,
      callback: "Request a callback",
      whatsapp: "Chat on WhatsApp",
      call: "Call",
      next: {
        head: "What happens next",
        steps: [
          { title: "We review your request", text: "We read what you have told us." },
          { title: "We contact you", text: "Someone from the team gets in touch." },
          { title: "We talk and scope", text: "We agree what is needed and how to start." },
          { title: "You receive a plan", text: "A written plan for your review." },
        ],
      },
    },
    related: { head: head("Services that go with this one", "go with this one"), slugs: s.related },
    faq: { items: s.faq, verified: false }, // TODO(client): approve every answer
  };
}

const gen = (title: string, highlight: string, paragraph?: string) => head(title, highlight, paragraph);

/* ---------------------------------------------------------------- Cybersecurity Consulting & NCA Compliance */
export const cyberConsultingDeploy = deployPage({
  image: { src: "/assets/services/cyber-consulting-hero.jpg", alt: "A pair of open hands holding a glowing padlock at the centre of a network of connected devices", width: 1400, height: 738 }, // TODO(client): confirm the photo is licensed for use
  callouts: ["Assess · advise · improve", "Plain-language reports", "One accountable team"],
  brands: gen("Security tools our advice is built around", "advice is built around", "Our reviews are independent of any single product, but these are the platforms we meet most often."),
  why: {
    head: gen("Why a clear view of your security comes first", "a clear view"),
    paragraphs: [
      "Security spending works best when it follows a clear picture of what you have, what could go wrong and what matters most. Without that picture, it is easy to buy tools that do not address your real risks.",
      "Consulting gives you that picture in plain language, with priorities you can act on and a way to explain them to your leadership and to the National Cybersecurity Authority requirements that apply to you.",
    ],
    quick: { question: "What is cybersecurity consulting?", answer: "Independent review of your systems, risks and policies, followed by clear, prioritised advice on what to fix first and how to work towards the requirements that apply to you." },
    blocks: [
      { icon: "security", title: "Know your risks", text: "A clear picture of where your exposure really is." },
      { icon: "doc", title: "Clear priorities", text: "Findings ordered by what matters most to your business." },
      { icon: "shield", title: "Work towards NCA", text: "Support aligning your controls with NCA requirements." },
      { icon: "running-cost", title: "Spend with purpose", text: "Money goes to the gaps that matter, not to guesswork." },
    ],
  },
  solutions: {
    head: gen("What our consulting covers", "consulting covers", "Six areas that make up a practical security review."),
    items: [
      { scene: "security", title: "Vulnerability assessments", summary: "Find weaknesses in systems and networks before someone else does.", checks: ["Servers and endpoints", "Network and perimeter", "Prioritised findings"], link: "security-ops" },
      { scene: "architect", title: "Security architecture review", summary: "Check that your design protects what it should, in the right places.", checks: ["Network segmentation", "Identity and access", "Cloud and on-site links"], link: "security-appliances" },
      { scene: "assess", title: "Risk analysis", summary: "Weigh what could go wrong against what it would cost you.", checks: ["Assets and owners", "Threats and impact", "A simple risk register"] },
      { scene: "doc", title: "Policy and procedure development", summary: "Written rules your people can understand and follow.", checks: ["Acceptable use and access", "Incident handling steps", "Review and approval routines"] },
      { scene: "shield", title: "NCA compliance readiness", summary: "Help working towards the National Cybersecurity Authority requirements that apply to you.", checks: ["Gap review against controls", "Evidence you will need", "A plan to close gaps"] },
      { scene: "team", title: "Awareness and handover", summary: "Make sure your team can carry the advice forward.", checks: ["Walk-through of findings", "Guidance for staff", "Follow-up questions answered"] },
    ],
  },
  approach: {
    head: gen("Our approach: scope, assess, analyse, advise", "scope, assess, analyse, advise"),
    steps: [
      { icon: "assess", title: "Scope", text: "We agree what is in the review and who we need to speak to." },
      { icon: "tested", title: "Assess", text: "We review systems, settings and documents against the scope." },
      { icon: "architect", title: "Analyse", text: "We weigh findings by risk and by how much they matter to you." },
      { icon: "doc", title: "Advise", text: "We present clear priorities and recommended next steps." },
    ],
  },
  steps: {
    head: gen("How an engagement runs", "an engagement runs", "Five steps from first conversation to written advice. The schedule is agreed at scoping."),
    items: [
      { title: "Scoping conversation", text: "What you want reviewed, and why now." },
      { title: "Information gathering", text: "Documents, diagrams and conversations with your team." },
      { title: "Technical review", text: "Hands-on checks agreed with you beforehand." },
      { title: "Analysis and prioritising", text: "Findings ordered by risk to your business." },
      { title: "Report and walk-through", text: "Written advice, explained in person." },
    ],
    note: "Follow-up support is arranged with you", // TODO(client): confirm
  },
  receive: {
    head: gen("What you receive", "you receive"),
    items: [
      { icon: "doc", title: "Findings report", text: "Written in plain language." },
      { icon: "assess", title: "Risk summary", text: "What matters most, and why." },
      { icon: "design", title: "Architecture notes", text: "Where the design can be strengthened." },
      { icon: "schedule", title: "A prioritised action plan", text: "Next steps in a sensible order." },
      { icon: "shield", title: "NCA readiness notes", text: "Where you stand against the controls reviewed." },
      { icon: "care", title: "Optional follow-up", text: "Help acting on the advice if you want it." },
    ],
  },
  tags: ["Risk", "Policy", "Compliance", "Review"],
  closing: { head: gen("Want a clear view of your security position? Let us help you start.", "help you start."), tag: "Where would you like to start?" },
  related: ["security-ops", "security-appliances", "managed-it", "disaster-recovery", "it-deployment"],
  faq: [
    { question: "What is included in a consulting engagement?", answer: "That depends on the scope we agree with you, but usually a review of systems and documents, an analysis of risk and a written report with prioritised advice. We write down what is in scope before any work starts." },
    { question: "Does this make us compliant with NCA requirements?", answer: "We help you understand where you stand and plan the work to close gaps. Meeting the requirements depends on actions taken across your organisation, so we do not promise an outcome." },
    { question: "How long does a review take?", answer: "It depends on the size of the environment and the scope. We agree the schedule with you once we have seen what is involved." },
    { question: "Will you test our live systems?", answer: "Only with your agreement. We agree what is checked, when and how, so that your daily work is not put at risk." },
    { question: "Can you help us fix what you find?", answer: "We can advise on fixes and work with your team or your suppliers. Where we are asked to carry out changes, that is scoped separately." },
    { question: "How do we get started?", answer: "Send us a callback request or message us on WhatsApp. We will contact you, ask about your goals and suggest the first step." },
  ],
});

/* ---------------------------------------------------------------- Cloud Migration */
export const cloudMigrationDeploy = deployPage({
  image: { src: "/assets/services/cloud-migration-hero.jpg", alt: "A glowing blue cloud sitting on a circuit-board landscape", width: 1200, height: 675 }, // TODO(client): confirm the image is licensed for use
  callouts: ["Assess · plan · migrate", "Secure by design", "One accountable team"], // TODO(client): confirm "Secure by design"
  brands: gen("Platforms we plan and migrate around", "plan and migrate around", "We recommend what fits your workloads, and stay independent of any single provider."),
  why: {
    head: gen("Why planning matters more than the move", "planning matters"),
    paragraphs: [
      "A cloud move is easy to start and hard to undo. The best results come from knowing what you run today, what is worth moving and in what order, before anything leaves your premises.",
      "A planned migration keeps your people working, keeps your data protected and leaves you with an environment you understand and can afford to run.",
    ],
    quick: { question: "What is cloud migration?", answer: "Assessing what you run today, planning what moves and when, moving it carefully to public, private or hybrid cloud, then tuning the result once it is live." },
    blocks: [
      { icon: "reliability", title: "Steady operations", text: "A move planned around how your people work." },
      { icon: "security", title: "Protected data", text: "Security and access planned in from the start." },
      { icon: "growth", title: "Room to grow", text: "Capacity that follows your needs, not the reverse." },
      { icon: "running-cost", title: "Understood cost", text: "Sensible choices that keep running costs clear." },
    ],
  },
  solutions: {
    head: gen("What a migration covers", "migration covers", "Six areas we plan together before and during a move."),
    items: [
      { scene: "assess", title: "Assessment and discovery", summary: "Understand what you run, how it connects and what depends on it.", checks: ["Applications and servers", "Dependencies and data", "Suitability for cloud"] },
      { scene: "architect", title: "Target design", summary: "Choose where each workload should live and how it connects.", checks: ["Public, private or hybrid", "Network and identity design", "Security controls"] },
      { scene: "cloud", title: "Migration execution", summary: "Move workloads carefully, in an order agreed with you.", checks: ["Staged moves", "Testing before cutover", "A way back for each step"] },
      { scene: "storage", title: "Data and backup", summary: "Protect your data before, during and after the move.", checks: ["Data transfer planning", "Backup in the new setup", "Restore checks"], link: "disaster-recovery" },
      { scene: "network", title: "Connectivity", summary: "Make sure people and sites can reach what moved.", checks: ["Links to cloud", "VPN and remote access", "Bandwidth review"], link: "networking" },
      { scene: "growth", title: "Optimise after go-live", summary: "Tune the new environment once you can see how it behaves.", checks: ["Right-sizing", "Cost review", "Handover to your team"], link: "managed-it" },
    ],
  },
  approach: {
    head: gen("Our approach: assess, plan, migrate, optimise", "assess, plan, migrate, optimise"),
    steps: [
      { icon: "assess", title: "Assess", text: "We map what you run and what depends on what." },
      { icon: "architect", title: "Plan", text: "We decide what moves, where to, and in what order." },
      { icon: "cloud", title: "Migrate", text: "We move workloads in stages and test each one." },
      { icon: "growth", title: "Optimise", text: "We tune the result and hand it over to your team." },
    ],
  },
  steps: {
    head: gen("How a migration runs", "a migration runs", "Five steps from first look to handover. The schedule is agreed at scoping, based on what is being moved."),
    items: [
      { title: "Discovery and requirements", text: "What you run today and what you need." },
      { title: "Target design and plan", text: "Where each workload goes and in what order." },
      { title: "Preparation", text: "Landing zone, connectivity and access set up." },
      { title: "Migration and testing", text: "Workloads moved in stages and checked." },
      { title: "Handover and review", text: "Documentation and a look at what to tune." },
    ],
    note: "Support after go-live is arranged with you", // TODO(client): confirm
  },
  receive: {
    head: gen("What you receive", "you receive"),
    items: [
      { icon: "assess", title: "Assessment summary", text: "What you run and what is ready to move." },
      { icon: "design", title: "Target design", text: "How the new environment fits together." },
      { icon: "schedule", title: "A migration plan", text: "Order of moves and who approves each." },
      { icon: "tested", title: "Tested migrated workloads", text: "Checked against the plan." },
      { icon: "doc", title: "Handover documentation", text: "Records your team can use." },
      { icon: "care", title: "Optional ongoing support", text: "Help after go-live if you want it." },
    ],
  },
  tags: ["Hybrid", "Backup", "Security", "Network"],
  closing: { head: gen("Thinking about moving to the cloud? Let us help you plan it well.", "plan it well."), tag: "Where would you like to start?" },
  related: ["it-deployment", "disaster-recovery", "managed-it", "servers-storage", "networking"],
  faq: [
    { question: "What is included in a cloud migration?", answer: "That depends on your scope, but usually an assessment, a target design and plan, preparation, the migration itself with testing, and handover. We write down what is in scope before any work starts." },
    { question: "Do we have to move everything?", answer: "No. Many businesses move only what makes sense and keep the rest where it is. We help you decide what moves, what stays and what is better retired." },
    { question: "How long does a migration take?", answer: "It depends on how much is moving and how connected it is. We agree the schedule with you at scoping, once we have seen what is involved." },
    { question: "How do you protect our data during the move?", answer: "We plan data transfer, access and backup before anything moves, and check each stage before the next one begins." },
    { question: "Can you help after we have moved?", answer: "Yes. Support after go-live is arranged with you, from tuning the new environment through to ongoing management." },
    { question: "How do we get started?", answer: "Send us a callback request or message us on WhatsApp. We will contact you, ask what you run today and suggest the first step." },
  ],
});

/* ---------------------------------------------------------------- Managed IT Support */
export const managedItDeploy = deployPage({
  image: { src: "/assets/services/managed-it-hero.jpg", alt: "Two IT colleagues reviewing a tablet in a busy monitoring room", width: 1400, height: 788 }, // TODO(client): confirm the photo is licensed for use
  callouts: ["Monitor · support · improve", "A named point of contact", "One accountable team"], // TODO(client): confirm
  brands: gen("Platforms we look after day to day", "look after day to day", "We support what you already run, and stay independent of any single vendor."),
  why: {
    head: gen("Why steady IT support matters", "steady IT support"),
    paragraphs: [
      "Most IT problems are small when they start. Someone needs to notice them, deal with them and keep systems up to date before they turn into something that stops your people working.",
      "Managed support gives you that attention without needing to build a full team, and gives your own staff time back for work that moves the business forward.",
    ],
    quick: { question: "What is managed IT support?", answer: "An ongoing arrangement where a team monitors your systems, answers your users, keeps software up to date and reviews the health of your environment regularly." },
    blocks: [
      { icon: "reliability", title: "Fewer interruptions", text: "Issues spotted and handled early." },
      { icon: "security", title: "Kept up to date", text: "Patches and settings looked after regularly." },
      { icon: "growth", title: "Time back", text: "Your people spend less time on IT fixes." },
      { icon: "running-cost", title: "Predictable support", text: "An agreed arrangement instead of surprises." },
    ],
  },
  solutions: {
    head: gen("What we look after", "we look after", "Six areas of day-to-day IT, handled as one service."),
    items: [
      { scene: "network", title: "Monitoring and alerts", summary: "Keep an eye on servers, network and key services.", checks: ["Health and capacity", "Alerts that reach the right person", "Regular reports"] },
      { scene: "support", title: "Helpdesk support", summary: "A place for your people to ask for help.", checks: ["Requests and incidents", "Clear ownership", "Updates to the user"] },
      { scene: "server", title: "Patching and maintenance", summary: "Keep systems current and consistent.", checks: ["Operating systems", "Business applications", "Planned maintenance windows"] },
      { scene: "storage", title: "Backup checks", summary: "Make sure backups are running and can be restored.", checks: ["Backup status", "Restore tests", "Reports to you"], link: "disaster-recovery" },
      { scene: "security", title: "Security hygiene", summary: "Basic protection kept in good order.", checks: ["Endpoint protection", "Access reviews", "Escalation when needed"], link: "security-ops" },
      { scene: "doc", title: "Health checks and reviews", summary: "Step back regularly and look at the whole picture.", checks: ["Regular reviews", "Recommendations", "Planning ahead"] },
    ],
  },
  approach: {
    head: gen("Our approach: onboard, stabilise, operate, review", "onboard, stabilise, operate, review"),
    steps: [
      { icon: "assess", title: "Onboard", text: "We learn your environment and agree how we work together." },
      { icon: "tested", title: "Stabilise", text: "We fix the known issues and bring things to a steady state." },
      { icon: "support", title: "Operate", text: "We monitor, support and maintain day to day." },
      { icon: "growth", title: "Review", text: "We look at the results regularly and suggest improvements." },
    ],
  },
  steps: {
    head: gen("How support starts and runs", "support starts and runs", "Five steps from first conversation to steady running. The schedule is agreed with you."),
    items: [
      { title: "Understand your environment", text: "What you run, who uses it and what matters most." },
      { title: "Agree what is covered", text: "A clear written scope of support." },
      { title: "Set up monitoring and access", text: "Tools and permissions put in place." },
      { title: "Settle in", text: "Known issues dealt with and routines agreed." },
      { title: "Regular review", text: "A look at how things are going and what to improve." },
    ],
    note: "The support arrangement is agreed with you", // TODO(client): confirm
  },
  receive: {
    head: gen("What you receive", "you receive"),
    items: [
      { icon: "schedule", title: "A written support scope", text: "What is covered and how." },
      { icon: "support", title: "A route for requests", text: "Clear ways to ask for help." },
      { icon: "tested", title: "Regular health reports", text: "How your systems are doing." },
      { icon: "doc", title: "Up-to-date documentation", text: "Records kept current." },
      { icon: "growth", title: "Improvement suggestions", text: "Practical next steps." },
      { icon: "care", title: "A named contact", text: "Someone who knows your setup." },
    ],
  },
  tags: ["Helpdesk", "Patching", "Backup", "Monitoring"],
  closing: { head: gen("Want IT looked after day to day? Let us help you start.", "help you start."), tag: "Where would you like to start?" },
  related: ["security-ops", "disaster-recovery", "it-deployment", "cloud-migration", "servers-storage"],
  faq: [
    { question: "What is included in managed IT support?", answer: "That depends on what you agree with us, but usually monitoring, helpdesk support, patching and regular reviews. We write the scope down before support begins." },
    { question: "Can you work alongside our own IT team?", answer: "Yes. Some customers use us to extend a small team and others to cover everything. We agree who does what at the start." },
    { question: "How long does it take to get started?", answer: "It depends on the size of your environment. We agree the onboarding schedule with you once we have seen what is involved." },
    { question: "Can you support equipment you did not supply?", answer: "In most cases, yes. We look at what you have during onboarding and tell you plainly where support is not possible." },
    { question: "How will we know how things are going?", answer: "Through regular reports and reviews, so you can see what was done and what we recommend next." },
    { question: "How do we get started?", answer: "Send us a callback request or message us on WhatsApp. We will contact you, ask how IT is supported today and suggest the first step." },
  ],
});

/* ---------------------------------------------------------------- Disaster Recovery & Business Continuity */
export const disasterRecoveryDeploy = deployPage({
  image: { src: "/assets/services/disaster-recovery-hero.jpg", alt: "A hand touching a Disaster Recovery panel among connected technology icons", width: 1200, height: 627 }, // TODO(client): confirm the image is licensed for use
  callouts: ["Plan · protect · test", "Tested, not assumed", "One accountable team"],
  brands: gen("Backup and recovery platforms we work with", "recovery platforms we work with", "We design around your needs, and stay independent of any single vendor."),
  why: {
    head: gen("Why recovery should be tested, not assumed", "tested, not assumed"),
    paragraphs: [
      "Most businesses have backups. Far fewer know how long it would take to get back to work, or whether the right things are being protected at all.",
      "Disaster recovery planning starts with what your business cannot do without, then designs protection and a recovery routine around it, and checks that the routine really works.",
    ],
    quick: { question: "What is disaster recovery?", answer: "Planning and testing how your business gets its systems and data back after something goes wrong, based on how quickly you need to recover and how much data you can afford to lose." },
    blocks: [
      { icon: "reliability", title: "Know what matters", text: "Critical systems identified and ranked." },
      { icon: "security", title: "Protected data", text: "Backups designed around your needs." },
      { icon: "tested", title: "Proven by testing", text: "Recovery steps tried before you need them." },
      { icon: "running-cost", title: "Proportionate cost", text: "Protection that matches what each system is worth." },
    ],
  },
  solutions: {
    head: gen("What recovery planning covers", "recovery planning covers", "Six areas that together make recovery something you can rely on."),
    items: [
      { scene: "assess", title: "Business impact review", summary: "Work out what must keep running and what can wait.", checks: ["Critical systems", "Recovery targets", "Dependencies"] },
      { scene: "storage", title: "Backup strategy", summary: "Design copies of your data that you can really restore.", checks: ["What is backed up", "Where copies are kept", "Retention choices"] },
      { scene: "server", title: "Recovery design", summary: "Plan how systems come back and in what order.", checks: ["Recovery steps", "Secondary site options", "Roles and contacts"] },
      { scene: "cloud", title: "Cloud and replication options", summary: "Use cloud or a second site where it makes sense.", checks: ["Replication choices", "Cloud as a recovery site", "Connectivity needs"], link: "cloud-migration" },
      { scene: "tested", title: "Recovery testing", summary: "Practise the plan and learn from the result.", checks: ["Planned test exercises", "Results written up", "Improvements agreed"] },
      { scene: "doc", title: "Continuity planning", summary: "Write down how the business carries on while systems recover.", checks: ["Plans in plain language", "Who does what", "Regular review"] },
    ],
  },
  approach: {
    head: gen("Our approach: understand, design, implement, test", "understand, design, implement, test"),
    steps: [
      { icon: "assess", title: "Understand", text: "We learn what must keep running and how quickly." },
      { icon: "architect", title: "Design", text: "We design backup and recovery around those needs." },
      { icon: "deploy", title: "Implement", text: "We put the protection and the routines in place." },
      { icon: "tested", title: "Test", text: "We try the recovery and fix what we find." },
    ],
  },
  steps: {
    head: gen("How a recovery project runs", "a recovery project runs", "Five steps from first look to a tested plan. The schedule is agreed at scoping."),
    items: [
      { title: "Business impact review", text: "What matters most and how quickly it must return." },
      { title: "Design and specification", text: "Backup, recovery and equipment choices." },
      { title: "Implementation", text: "Protection and routines put in place." },
      { title: "Recovery testing", text: "The plan is tried and the results recorded." },
      { title: "Handover and review", text: "Documentation and a date to test again." },
    ],
    note: "Regular testing is arranged with you", // TODO(client): confirm
  },
  receive: {
    head: gen("What you receive", "you receive"),
    items: [
      { icon: "assess", title: "Impact review summary", text: "What matters and how it ranks." },
      { icon: "design", title: "Recovery design", text: "How systems come back, in order." },
      { icon: "storage", title: "Backup set-up", text: "Configured and checked." },
      { icon: "tested", title: "Test results", text: "What worked and what was fixed." },
      { icon: "doc", title: "Recovery documentation", text: "Steps your team can follow." },
      { icon: "care", title: "Optional ongoing testing", text: "Help repeating tests over time." },
    ],
  },
  tags: ["Backup", "Recovery", "Testing", "Continuity"],
  closing: { head: gen("Unsure your recovery would work? Let us help you plan and test it.", "plan and test it."), tag: "Where would you like to start?" },
  related: ["managed-it", "servers-storage", "cloud-migration", "security-ops", "it-deployment"],
  faq: [
    { question: "What is included in disaster recovery planning?", answer: "That depends on your scope, but usually a review of what matters most, a backup and recovery design, implementation, testing and documentation. We write down what is in scope before any work starts." },
    { question: "What are recovery time and recovery point targets?", answer: "They describe how quickly you need systems back and how much recent data you can afford to lose. We agree them with you and design around them." },
    { question: "How long does a project take?", answer: "It depends on how many systems are involved. We agree the schedule with you at scoping, once we have seen what is involved." },
    { question: "Will testing disrupt our work?", answer: "We agree what is tested and when with you beforehand, and choose approaches that keep daily work protected." },
    { question: "Can you work with the backups we already have?", answer: "Yes. We review what is in place first and keep what is fit for purpose." },
    { question: "How do we get started?", answer: "Send us a callback request or message us on WhatsApp. We will contact you, ask what must keep running and suggest the first step." },
  ],
});

/* ---------------------------------------------------------------- Security Operations */
export const securityOpsDeploy = deployPage({
  image: { src: "/assets/services/security-ops-hero.jpg", alt: "A hand touching a glowing shield and padlock surrounded by security icons", width: 1200, height: 628 }, // TODO(client): confirm the image is licensed for use
  callouts: ["Watch · detect · respond", "Clear escalation", "One accountable team"], // TODO(client): confirm
  brands: gen("Security platforms we monitor with", "we monitor with", "We work with what you have or choose with you, and stay independent of any single vendor."),
  why: {
    head: gen("Why someone needs to be watching", "someone needs to be watching"),
    paragraphs: [
      "Security tools produce alerts around the clock. Without people who know how to read them, important signals are missed and small incidents grow.",
      "Security operations puts skilled attention on your environment, with a clear way to decide what matters and what to do about it.",
    ],
    quick: { question: "What is security operations?", answer: "Ongoing monitoring of your systems for threats, with defined steps for investigating alerts and responding to incidents, supported by the tools that collect and connect the evidence." },
    blocks: [
      { icon: "security", title: "Earlier warning", text: "Suspicious activity noticed sooner." },
      { icon: "reliability", title: "Clear response", text: "Steps agreed before an incident, not during it." },
      { icon: "layers", title: "One view", text: "Alerts brought together in one place." },
      { icon: "growth", title: "Improves over time", text: "Lessons from each event feed back in." },
    ],
  },
  solutions: {
    head: gen("What security operations covers", "security operations covers", "Six areas that together keep watch over your environment."),
    items: [
      { scene: "security", title: "Threat monitoring", summary: "Keep watch for signs of attack across your systems.", checks: ["Endpoints and servers", "Network activity", "Cloud services"] },
      { scene: "layers", title: "SIEM configuration", summary: "Bring logs together so events can be seen in context.", checks: ["Log sources connected", "Rules tuned to you", "Dashboards and reports"] },
      { scene: "support", title: "Incident response", summary: "Agreed steps for when something goes wrong.", checks: ["Triage and escalation", "Containment guidance", "Written follow-up"] },
      { scene: "shield", title: "SOC as a service", summary: "Use a team that watches for you.", checks: ["Agreed hours of coverage", "Escalation routes", "Regular reporting"] },
      { scene: "assess", title: "Alert tuning", summary: "Reduce noise so real signals stand out.", checks: ["Review of alert rules", "Known-good activity", "Ongoing adjustment"] },
      { scene: "doc", title: "Reporting and review", summary: "Show what was seen and what was done.", checks: ["Regular summaries", "Recommendations", "Lessons learned"], link: "cyber-consulting" },
    ],
  },
  approach: {
    head: gen("Our approach: scope, build, operate, improve", "scope, build, operate, improve"),
    steps: [
      { icon: "assess", title: "Scope", text: "We agree what is watched, by whom and how." },
      { icon: "deploy", title: "Build", text: "We connect the sources and set up detection." },
      { icon: "security", title: "Operate", text: "We watch, investigate and escalate." },
      { icon: "growth", title: "Improve", text: "We tune the service from what we learn." },
    ],
  },
  steps: {
    head: gen("How a service starts and runs", "a service starts and runs", "Five steps from first conversation to steady operation. The schedule is agreed at scoping."),
    items: [
      { title: "Scope and priorities", text: "What matters most and what to watch." },
      { title: "Design and tooling", text: "Sources, rules and dashboards chosen." },
      { title: "Connect and configure", text: "Systems connected and detection set up." },
      { title: "Tuning and testing", text: "Alerts checked and tuned with you." },
      { title: "Handover to operation", text: "Escalation routes and reporting agreed." },
    ],
    note: "Coverage hours are agreed with you", // TODO(client): confirm
  },
  receive: {
    head: gen("What you receive", "you receive"),
    items: [
      { icon: "schedule", title: "An agreed scope", text: "What is watched and how." },
      { icon: "design", title: "Monitoring design", text: "How sources and alerts fit together." },
      { icon: "tested", title: "Configured and tested detection", text: "Checked against your environment." },
      { icon: "doc", title: "Response procedures", text: "Steps for each type of incident." },
      { icon: "growth", title: "Regular reports", text: "What was seen and what we recommend." },
      { icon: "care", title: "Optional ongoing service", text: "Operation after set-up if you want it." },
    ],
  },
  tags: ["Monitoring", "SIEM", "Response", "Cloud"],
  closing: { head: gen("Who is watching your environment? Let us help you start.", "help you start."), tag: "Where would you like to start?" },
  related: ["cyber-consulting", "security-appliances", "managed-it", "disaster-recovery", "it-deployment"],
  faq: [
    { question: "What is included in security operations?", answer: "That depends on the scope we agree with you, but usually monitoring, alert handling, incident response guidance and regular reporting. We write down what is in scope before any work starts." },
    { question: "Can you work with the security tools we already have?", answer: "In most cases, yes. We review what you have first and connect it, and we tell you plainly where something does not fit." },
    { question: "How long does it take to set up?", answer: "It depends on how many systems are involved. We agree the schedule with you at scoping, once we have seen what is involved." },
    { question: "What happens when you find an incident?", answer: "We follow the escalation steps agreed with you in advance, so the right people are told quickly and know what to do." },
    { question: "Can we keep part of this in-house?", answer: "Yes. We can cover everything or support your own team. We agree who does what at the start." },
    { question: "How do we get started?", answer: "Send us a callback request or message us on WhatsApp. We will contact you, ask what you monitor today and suggest the first step." },
  ],
});
