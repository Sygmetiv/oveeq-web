import type { DeploymentPage, Service } from "@/lib/content/types";

const head = (title: string, highlight: string, paragraph?: string) => ({ title, highlight, paragraph });

/** Dedicated page content (English only). No numbers, durations, SLAs, certifications or client names. */
const deploy: DeploymentPage = {
  hero: {
    image: { src: "/assets/services/it-deployment-hero.jpg", alt: "An engineer checking a monitoring dashboard on a tablet beside a cabled server rack in a data centre", width: 564, height: 340 }, // TODO(client): confirm the photo is licensed for use
    callouts: [
      { icon: "layers", label: "Design · build · run" },
      { icon: "shield", label: "Secure by design" }, // TODO(client): confirm
      { icon: "team", label: "One accountable team" },
    ],
    callback: "Request a callback",
    whatsapp: "Chat on WhatsApp",
    sceneLabel: "Server racks, network links, a security shield and a checklist, drawn as one connected environment",
  },
  brands: head("Equipment from the vendors businesses already trust", "vendors businesses already trust", "We plan around the makes you run today or choose with you, and stay independent of any single one."), // TODO(client): confirm vendor list
  why: {
    head: head("Why the foundation matters more than the tools on top", "the foundation"),
    paragraphs: [
      "Every application, call and file your people use sits on servers, a network, storage and security that most of them never think about. When that foundation is well planned, work feels simple. When it is not, every other project gets harder.",
      "Deploying it properly means choosing the right equipment for how you work, fitting it into your premises, and leaving your team with clear documentation instead of a mystery.",
    ],
    quick: {
      label: "Quick answer",
      question: "What is IT infrastructure deployment?",
      answer: "Planning, supplying, installing, configuring and testing the servers, network, storage, security and communication systems a business runs on, then handing them over with documentation.",
    },
    blocks: [
      { icon: "reliability", title: "Reliability", text: "Systems chosen and set up so daily work is not interrupted by avoidable faults." },
      { icon: "security", title: "Security", text: "Protection planned into the design from the start, not added afterwards." },
      { icon: "growth", title: "Room to grow", text: "A design that takes new users, sites and services without starting again." },
      { icon: "running-cost", title: "Running cost", text: "Sensible choices up front that keep support and renewal costs understandable." },
    ],
  },
  solutions: {
    head: head("What we deploy for you", "deploy for you", "Six areas that together make up a working IT environment."),
    items: [
      { scene: "network", title: "Network design and implementation", summary: "Wired and wireless networks that fit your buildings and how people move around them.", checks: ["LAN, WAN and VPN links", "Wired and wireless coverage", "Switching and routing set-up"], link: "networking" },
      { scene: "server", title: "Server deployment and virtualisation", summary: "Servers sized for your workloads, built and configured ready for use.", checks: ["Physical and virtual servers", "Operating systems and roles", "Consolidation of older machines"], link: "servers-storage" },
      { scene: "security", title: "Network security and compliance support", summary: "Protection planned into the network and the devices that connect to it.", checks: ["Firewalls and intrusion prevention", "Endpoint protection", "Policies that support your compliance needs"], link: "security-appliances" },
      { scene: "storage", title: "Storage and backup", summary: "Somewhere safe and fast for your data, and a copy you can get back.", checks: ["Shared and file storage", "Backup and restore set-up", "Capacity planned for growth"], link: "servers-storage" },
      { scene: "cloud", title: "Cloud integration", summary: "Connect your own systems with cloud services in a way that stays manageable.", checks: ["Hybrid connectivity", "Moving selected workloads", "Identity and access across both"], link: "cloud-migration" },
      { scene: "comms", title: "Communication systems and cabling", summary: "The cabling, racks, power and phone systems everything else depends on.", checks: ["IP telephony", "Structured cabling", "Racks and power"], link: "communication" },
    ],
  },
  approach: {
    head: head("Our approach: assess, architect, deploy, support", "assess, architect, deploy, support"),
    steps: [
      { icon: "assess", title: "Assess", text: "We survey your sites and talk through what you need the systems to do." },
      { icon: "architect", title: "Architect", text: "We design the topology and specify the hardware that fits it." },
      { icon: "deploy", title: "Deploy", text: "We install, cable, configure and test in a schedule agreed with you." },
      { icon: "support", title: "Support", text: "We hand over with documentation and stay available to help." }, // TODO(client): confirm support offer
    ],
  },
  steps: {
    head: head("How a deployment runs", "a deployment runs", "Five steps from first visit to handover. The schedule is agreed at scoping, based on your sites and scope."),
    items: [
      { title: "Site survey and requirements", text: "We visit, look at what is in place and note what you need." },
      { title: "Design and hardware specification", text: "A topology and a parts list you can review before anything is ordered." },
      { title: "Installation and cabling", text: "Equipment is fitted and connected in the order we agreed." },
      { title: "Configuration and testing", text: "Each system is set up and checked against the design." },
      { title: "Handover and documentation", text: "We walk your team through it and leave clear records." },
    ],
    note: "Support after go-live is arranged with you", // TODO(client): confirm
  },
  receive: {
    head: head("What you receive", "you receive"),
    items: [
      { icon: "design", title: "Topology and design document", text: "A clear picture of how everything connects." },
      { icon: "layers", title: "Hardware specification", text: "What was chosen, and why it fits." },
      { icon: "tested", title: "Installed and tested environment", text: "Systems working as designed." },
      { icon: "doc", title: "Handover documentation", text: "Records your own team can use." },
      { icon: "schedule", title: "An agreed schedule", text: "Set at scoping and kept visible." },
      { icon: "care", title: "Optional ongoing support", text: "Help after go-live if you want it." }, // TODO(client): confirm
    ],
  },
  industries: {
    head: head("Built around how your sector works", "your sector works"),
    items: [
      // TODO(client): confirm which sectors OVEEQ serves
      { scene: "government", title: "Government", text: "Controlled access and dependable networks for public-facing and back-office teams.", tags: ["Security", "Backup"] },
      { scene: "education", title: "Education", text: "Wi-Fi and systems that cope with many users across campuses.", tags: ["Wi-Fi", "Cabling"] },
      { scene: "healthcare", title: "Healthcare", text: "Systems for sensitive records that people need to reach quickly.", tags: ["Security", "Backup"] },
      { scene: "finance", title: "Finance", text: "Careful design for data that must be protected and recoverable.", tags: ["Security", "Storage"] },
      { scene: "hospitality", title: "Hospitality", text: "Guest and staff networks that work across rooms and floors.", tags: ["Wi-Fi", "Telephony"] },
      { scene: "retail", title: "Retail and manufacturing", text: "Connected sites, branches and floors running on one design.", tags: ["Network", "Servers"] },
    ],
  },
  whyOveeq: {
    head: head("Why work with OVEEQ", "work with OVEEQ"),
    items: [
      { icon: "team", title: "A Riyadh-based team", text: "People close to your sites, who can visit and talk things through." }, // TODO(client): confirm
      { icon: "layers", title: "One team from design to support", text: "The people who plan it are the people who build and look after it." },
      { icon: "reuse", title: "Your existing hardware reviewed first", text: "We keep what is worth keeping and replace only what has reached the end of its life." }, // TODO(client): confirm
      { icon: "vendor", title: "Independent of any one vendor", text: "We recommend what fits your needs, not what a single brand sells." }, // TODO(client): confirm
    ],
  },
  closing: {
    head: head("Planning an infrastructure project? Let us help you start it well.", "start it well."),
    tag: "Where would you like to start?",
    callback: "Request a callback",
    whatsapp: "Chat on WhatsApp",
    call: "Call",
    next: {
      head: "What happens next",
      steps: [
        { title: "We review your request", text: "We read what you have told us." },
        { title: "We contact you", text: "Someone from the team gets in touch." },
        { title: "We survey and scope", text: "We look at the site and agree what is needed." },
        { title: "You receive a plan", text: "A written plan and design for your review." },
      ],
    },
  },
  related: {
    head: head("Services that go with this one", "go with this one"),
    slugs: ["networking", "servers-storage", "cloud-migration", "managed-it", "disaster-recovery"],
  },
  faq: {
    items: [
      { question: "What is included in an infrastructure deployment?", answer: "That depends on your scope, but usually a site survey, a design and hardware specification, installation and cabling, configuration and testing, and handover documentation. We write down what is in scope before any work starts." },
      { question: "Can you work with our existing hardware?", answer: "Yes. We review what you have first and keep what is still fit for purpose. We only suggest replacing equipment that has reached the end of its life or cannot do what you need." },
      { question: "How long does a deployment take?", answer: "It depends on the size of the sites and the scope of work. We agree the schedule with you at scoping, once we have seen what is involved." },
      { question: "Can you deploy across several sites?", answer: "Yes. We can plan a common design and roll it out site by site, in an order that suits how your business operates." },
      { question: "Do you support the environment afterwards?", answer: "We can. Support after go-live is arranged with you, from handover help through to ongoing management with our Managed IT Support service." },
      { question: "How do we get started?", answer: "Send us a callback request or message us on WhatsApp. We will contact you, ask about your sites and goals, and suggest the first step." },
    ],
    verified: false, // TODO(client): approve every answer
  },
};

/**
 * IT Infrastructure Deployment (Professional Services).
 * TODO(client): approve the hero wording, the challenge and approach text, the phase activities, deliverables and outcomes, and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the deliverables and the phase activities describe how OVEEQ really works (they contain no durations, SLAs or guarantees).
 * TODO(client): confirm the "Secure by design", "Riyadh-based team", "vendor independent" and "existing hardware reviewed first" statements, the sector list, the hardware and support offered, and that support after go-live is arranged per client.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const itDeployment: Service = {
  slug: "it-deployment",
  pillarSlug: "professional-services",
  order: 1,
  name: "IT Infrastructure Deployment",
  legacyId: "svc-it-deployment",
  icon: "it-deployment",
  art: "it-deployment",
  summary: "End-to-end deployment of servers, networks, storage, and communication systems, executed with minimal disruption.",
  hero: {
    eyebrow: "Professional Services",
    headline: { before: "IT infrastructure deployment, planned and", highlight: "delivered in Saudi Arabia" },
    paragraph: "We design, supply, install and hand over the servers, network, storage, security and communication systems your business runs on.",
    stats: [
      { value: "4", label: "Phases" },
      { value: "6", label: "Deliverables" },
      { value: "4", label: "Inputs from you" },
    ],
  },
  relatedVendors: ["dell", "cisco", "hpe-aruba", "synology", "exagrid", "panduit", "schneider-electric", "veeam", "vmware", "microsoft"], // TODO(client): confirm
  blocks: {
    kind: "professional",
    challenge: [
      "Rolling out new servers, network equipment and communication systems touches almost every part of a working business, and the people who depend on it cannot stop and wait.",
      "Projects run into trouble when the plan is vague, when equipment arrives before the site is ready, or when nobody owns the order in which things change.",
    ],
    approach: "We treat the rollout as a sequence, not a single event. We agree the order of changes with you, prepare each stage in advance, and carry them out so that people keep working while the new environment is built beside the old one.",
    phases: [
      {
        title: "Plan",
        activities: [
          "Review the current environment and the target design",
          "Agree the order of changes and who approves each one",
          "Check site readiness: space, power, cabling and access",
        ],
        output: "An agreed rollout plan",
      },
      {
        title: "Prepare",
        activities: [
          "Stage and configure equipment before it reaches your site",
          "Prepare the cutover steps and a way back for each one",
          "Brief the people who will be affected",
        ],
        output: "Equipment ready to install and a cutover checklist",
      },
      {
        title: "Deploy",
        activities: [
          "Install and connect equipment in the agreed order",
          "Move services across in planned windows",
          "Test each stage against the design",
        ],
        output: "Working systems, tested against the design",
      },
      {
        title: "Hand over",
        activities: ["Walk your team through what was installed", "Document the final configuration", "Review what remains open"],
        output: "Handover documents and a list of open items",
      },
    ],
    deliverables: ["Rollout plan", "Equipment and cabling schedule", "Cutover checklist", "Test record", "As-built documentation", "Handover notes"],
    needFromYou: [
      "Access to the sites and rooms involved",
      "A named person who can approve changes",
      "The people who know the current systems",
      "Agreed times when changes can take place",
    ],
    outcomes: [
      "A new environment that works as designed",
      "Fewer surprises on the day of each change",
      "Documentation your team can use after we leave",
      "A clear record of what was installed and where",
    ],
    relatedServices: ["managed-it", "cloud-migration"],
  },
  faq: {
    items: [
      { question: "What is included in an infrastructure deployment?", answer: "That depends on your scope, but usually a site survey, a design and hardware specification, installation and cabling, configuration and testing, and handover documentation. We write down what is in scope before any work starts." },
      { question: "Can you work with our existing hardware?", answer: "Yes. We review what you have first and keep what is still fit for purpose. We only suggest replacing equipment that has reached the end of its life or cannot do what you need." },
      { question: "How long does a deployment take?", answer: "It depends on the size of the sites and the scope of work. We agree the schedule with you at scoping, once we have seen what is involved." },
      { question: "How do we get started?", answer: "Send us a callback request or message us on WhatsApp. We will contact you, ask about your sites and goals, and suggest the first step." },
    ],
    verified: false,
  },
  deploy,
  cta: { tag: "Where would you like to start?", title: "Planning an infrastructure project? Let us help you start it well.", button: "Request a callback" },
  seo: {
    title: "IT Infrastructure Deployment | Professional Services | OVEEQ Saudi Arabia",
    description: "End-to-end deployment of servers, networks, storage, and communication systems, executed with minimal disruption. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
