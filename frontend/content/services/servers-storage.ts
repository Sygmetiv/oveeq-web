import type { Service } from "@/lib/content/types";

/**
 * Servers & Storage (Hardware & Infrastructure).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the specification rows, sizing questions, environments and delivery steps match how OVEEQ works.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const serversStorage: Service = {
  slug: "servers-storage",
  pillarSlug: "hardware-infrastructure",
  order: 1,
  name: "Servers & Storage",
  legacyId: "svc-servers-storage",
  icon: "servers-storage",
  art: "servers-storage",
  heroArt: "scene-servers-storage",
  summary: "Rack servers, tower servers, blade systems, NAS and SAN storage arrays, specified to your workload and growth trajectory.",
  hero: {
    eyebrow: "Servers & Storage",
    headline: { before: "Servers and storage,", highlight: "sized to the workload." },
    paragraph: "Rack, tower and blade servers with NAS and SAN storage, specified around the applications you run and the growth you expect, then supplied for sites across Saudi Arabia.",
    stats: [
      { value: "3", label: "Supply areas" },
      { value: "9", label: "Brands we specify" },
      { value: "4", label: "Delivery steps" },
    ],
    chips: ["Servers", "Storage", "Backup and recovery", "Data centre essentials"],
    chipLinks: [
      { icon: "servers", target: "supply-servers" },
      { icon: "storage", target: "supply-storage" },
      { icon: "backup", target: "continuity" },
      { icon: "datacentre", target: "supply-datacentre" },
    ],
  },
  // TODO(client): confirm which brands OVEEQ specifies for servers and storage. HPE is left out until its server and storage range is confirmed.
  relatedVendors: ["dell", "synology", "exagrid", "vmware", "microsoft", "veeam", "acronis", "veritas", "red-hat"],
  blocks: {
    kind: "hardware",
    code: "HW-01",
    appliesTo: [
      "Application and database servers",
      "Virtualisation hosts",
      "File and backup storage",
      "Branch and head-office server rooms",
    ],
    specs: [
      {
        item: "Compute",
        look: "Processor count and speed against the busiest hour of your applications, with room to grow.",
        options: ["Rack servers", "Tower servers", "Blade systems"],
      },
      {
        item: "Memory",
        look: "How much memory each workload needs today, and what virtualisation will add.",
        options: ["Standard", "High capacity", "Memory-optimised"],
      },
      {
        item: "Storage capacity and speed",
        look: "Usable capacity after protection, plus the speed your databases and virtual machines expect.",
        options: ["NAS", "SAN", "Flash", "Hybrid"],
      },
      {
        item: "Data protection",
        look: "How data is protected inside the array and how it is backed up outside it.",
        options: ["RAID levels", "Replication", "Backup target"],
      },
      {
        item: "Connectivity",
        look: "The ports and speeds that join servers and storage to your network.",
        options: ["1 GbE", "10 GbE", "25 GbE", "Fibre Channel"],
      },
      {
        item: "Management and lifecycle",
        look: "How the equipment is monitored, updated and eventually replaced.",
        options: ["Remote management", "Firmware planning", "Warranty term"],
      },
    ],
    sizingQuestions: [
      "Which applications and databases will run on this hardware, and how many people depend on them?",
      "How much data do you hold today, and how fast is it growing each year?",
      "Which workloads must keep running if one server fails?",
      "Will you run virtual machines, and how many hosts do you expect?",
      "How is the data backed up now, and how quickly must it be restored?",
      "Where will the equipment live, and what power and cooling are already there?",
    ],
    environments: [
      {
        title: "Single-office server room",
        text: "A few servers and one storage system, kept simple to manage by a small IT team.",
      },
      {
        title: "Head office and branches",
        text: "A central platform with smaller systems at branch sites, planned so they can be managed as one estate.",
      },
      {
        title: "Virtualised data centre",
        text: "Clustered hosts on shared storage, where capacity and failure planning shape the design.",
      },
    ],
    deliveryPath: [
      {
        title: "Discover",
        text: "We list applications, data volumes and growth, and note anything that must not stop.",
      },
      {
        title: "Design",
        text: "We size servers and storage to the workload and draw the rack layout for your review.",
      },
      {
        title: "Deploy",
        text: "We stage the hardware, install it in the rack, connect it and test it against the design.",
      },
      {
        title: "Support",
        text: "We hand over documentation and help plan firmware updates, expansion and replacement.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "Should we keep our servers on-premises or move to the cloud?",
        answer: "It depends on the workload. Systems that need low latency, local data or tight control often stay on-premises, while others suit the cloud. Many organisations use both, so we look at each application separately before recommending where it should run.",
      },
      {
        question: "How do you move us to new servers with little downtime?",
        answer: "We build and test the new platform alongside the old one, move workloads across in an agreed order and check each one before and after. Where a short pause is unavoidable, we agree the timing with you first.",
      },
      {
        question: "Does a NAS count as a backup?",
        answer: "Not on its own. A NAS is storage, and if the only copy of your data lives on it, a failure or a mistake can still lose that data. A backup is a separate copy, kept apart from the original, that you have tested restoring from.",
      },
      {
        question: "How do we size storage for growth?",
        answer: "We start from what you hold today and how fast it has grown, then add what new projects, retention needs and backup copies will require. We design in room to expand, so you can add capacity without replacing the system.",
      },
    ],
    verified: false,
  },
  // Composed page sections (components/services/sections). Each is optional: a section shows only when its data exists.
  // TODO(client): confirm every statement below that depends on OVEEQ's real terms, ranges and services.
  page: {
    // TODO(client): confirm the Riyadh-based team, the "same people" and the vendor-independence statements, and the existing-server review offer
    overview: {
      heading: "Servers and storage, specified and supported",
      highlight: "in Saudi Arabia.",
      intro: "OVEEQ is based in Riyadh. We specify, supply and support servers and storage for Saudi organisations, as part of one vendor-independent design. We define what you need to store and protect first, then decide whether on-premises, cloud or both fits.",
      points: [
        { icon: "cyber-consulting", title: "Riyadh-based team", text: "Local engineers who plan, deploy and support your platform." },
        { icon: "data-analytics", title: "Sized to your workloads", text: "Chosen around what you store, who reaches it and how you will grow." },
        { icon: "managed-it", title: "One accountable team", text: "The same people audit, supply, install and support it." },
        { icon: "system-integration", title: "Vendor independent", text: "We recommend a brand only where it fits your design." },
      ],
      // TODO(client): approve the picture (server racks, a NAS and a cloud with "Servers / Storage / Backup" labels)
      image: { src: "/assets/images/servers-storage-overview.webp", alt: "Server racks and a storage unit connected to the cloud, with a shield for backup and protection", width: 1536, height: 1024 },
      illustration: "servers-storage",
      illustrationLabel: "Illustration of a server rack, a storage array and a cloud backup tile",
      pills: ["Servers", "Storage", "Backup"],
      callout: "Already own servers? We review them first. Some can be tuned and kept, others are better replaced, and we will tell you which is which and why.",
      banner: { tagline: "Right-sized infrastructure, from the first audit to the last cable.", cta: "Start with a conversation" },
    },
    challenges: {
      label: "Challenges we solve",
      title: "Problems we hear most often",
      highlight: "most often",
      paragraph: "If one of these sounds familiar, the platform is probably due a review.",
      items: [
        { title: "Servers that are ageing and slowing down", icon: "ageing" },
        { title: "Storage running out sooner than planned", icon: "capacity" },
        { title: "Slow recovery after a failure", icon: "recovery" },
        { title: "Backups that nobody has tested", icon: "backup" },
        { title: "Running costs that keep climbing", icon: "cost" },
      ],
    },
    continuity: {
      label: "Resilience",
      title: "Keep running when things fail",
      highlight: "when things fail",
      paragraph: "Three layers of protection, each planned around what your business cannot afford to lose.",
      items: [
        {
          title: "Data backup",
          icon: "backup",
          protects: "Your files, databases and virtual machines, copied to a separate place.",
          we: "Choose the backup software and target, set what is copied and how often, and keep a copy apart from the original.",
          tested: "We restore real data and show you the result before handover.",
        },
        {
          title: "Business continuity",
          icon: "continuity",
          protects: "The systems people need to keep working when part of the setup fails.",
          we: "Map which services matter most, remove single points of failure where it makes sense and write down what to do when something stops.",
          tested: "We walk your team through the plan and try the failover steps that apply.",
        },
        {
          title: "Disaster recovery",
          icon: "disaster",
          protects: "Your ability to bring systems back after a serious loss, such as the loss of a site.",
          we: "Plan a second location or copy of your data, agree the order systems return in and document every step.",
          tested: "Recovery steps are rehearsed with your team and what we learn goes back into the plan.",
        },
      ],
    },
    supply: {
      label: "What we supply",
      title: "Three areas we specify and supply",
      highlight: "specify and supply",
      paragraph: "Each is sized to your workload and delivered with the same four steps.",
      panels: [
        {
          title: "Servers",
          icon: "servers",
          // TODO(client): approve the description, "best for" line and button label of each panel
          blurb: "We specify the processor, memory and form factor around the applications you run, then supply and install them.",
          bestFor: "Teams running business applications, databases or virtual machines.",
          cta: "Ask about servers",
          // TODO(client): confirm the blade, hyper-converged and custom ranges OVEEQ can supply
          items: ["Rack and tower servers", "Blade systems", "Hyper-converged systems", "Custom configurations"],
        },
        {
          title: "Storage",
          icon: "storage",
          blurb: "We size capacity and speed for the data you hold today and the growth you expect, with protection built in.",
          bestFor: "Organisations with growing file, database or backup data.",
          cta: "Ask about storage",
          // TODO(client): confirm the all-flash, hybrid and software-defined options OVEEQ can supply
          items: ["NAS", "SAN", "All-flash arrays", "Hybrid SSD and HDD", "Software-defined storage"],
        },
        {
          title: "Data centre essentials",
          icon: "datacentre",
          blurb: "We look after the room around the equipment, so power, cooling and cabling are planned with it and not after it.",
          bestFor: "New server rooms, moves and refits.",
          cta: "Talk to us",
          // TODO(client): confirm which data centre items OVEEQ supplies itself and which come through partners
          items: ["Racks and enclosures", "Power and cooling", "Structured cabling", "Design and build", "Backup and recovery set-up"],
        },
      ],
    },
    // TODO(client): confirm these five services are the ones OVEEQ delivers for servers and storage, and approve each description
    capabilities: {
      title: "Our server and storage services",
      highlight: "server and storage services",
      paragraph: "What we do around the hardware, from the first review to the day-to-day.",
      layout: "centered",
      items: [
        { title: "Server and storage assessment", icon: "assess", text: "We review what you run today and show where it is under strain." },
        { title: "Sizing and selection", icon: "sizing", text: "We size servers and storage to your workloads and expected growth." },
        { title: "Installation and configuration", icon: "install", text: "We install, configure and test everything in place." },
        { title: "Data and workload migration", icon: "migrate", text: "We move data and workloads across in an agreed order." },
        { title: "Managed support and refresh", icon: "managed", text: "We look after the estate and plan renewals as it ages." },
      ],
    },
    benefits: {
      label: "Benefits",
      title: "Why a well-matched platform pays off",
      highlight: "pays off",
      paragraph: "What you notice once the hardware fits the work.",
      items: [
        { title: "Performance", icon: "performance", text: "Applications respond the way people expect, even in the busiest hour of the day." },
        { title: "Lower running costs", icon: "cost", text: "Right-sized equipment draws less power and takes less rack space than buying for a worst case." },
        { title: "Resilience", icon: "resilience", featured: true, text: "Failures are planned for, so one component going down does not stop the business." },
        { title: "Room to grow", icon: "growth", text: "Capacity and expansion paths are designed in from the start, so growth is a plan and not a project of its own." },
      ],
      // TODO(client): approve the promise line
      promise: { text: "A platform matched to your workload, planned for failure and ready to grow.", cta: "Talk to an engineer" },
    },
    brands: {
      label: "Brands",
      title: "Brands we specify",
      paragraph: "We choose between them on fit. Open a brand page to see what we do with it.",
      // TODO(client): confirm the brands and approve each one-line description
      items: [
        { vendor: "dell", line: "Rack, tower and blade servers with storage arrays." },
        { vendor: "synology", line: "NAS storage for shared files and backup copies." },
        { vendor: "exagrid", line: "Disk-based storage built to hold backup copies." },
        { vendor: "vmware", line: "Virtualisation that lets several workloads share hardware." },
        { vendor: "microsoft", line: "Server operating systems and virtualisation." },
        { vendor: "veeam", line: "Backup, replication and recovery software." },
        { vendor: "acronis", line: "Backup and recovery software for servers and devices." },
        { vendor: "veritas", line: "Enterprise backup and data protection software." },
        { vendor: "red-hat", line: "Enterprise Linux and open virtualisation platforms." },
      ],
    },
    process: {
      label: "How we work",
      title: "Four steps from first call to handover",
      highlight: "first call to handover",
      paragraph: "The same path every time, so you always know what comes next.",
      steps: [
        { title: "Assess and design", text: "We list your applications, data and growth, then design the platform and show you the layout.", icon: "assess" },
        { title: "Plan the project", text: "We agree the order of work, the timing and who does what, including anything that must not stop.", icon: "plan" },
        { title: "Procure and prepare", text: "We source the equipment, stage it and configure it before anything reaches your site.", icon: "procure" },
        { title: "Deploy, migrate and support", text: "We install, move your workloads across, test, hand over documents and stay available afterwards.", icon: "deploy" },
      ],
    },
    related: { label: "Related services", title: "Services that go with this one",
      highlight: "go with this one", paragraph: "Hardware rarely stands alone, so these are the services most often planned with it.", slugs: ["networking", "disaster-recovery", "managed-it"] },
    // TODO(client): add real project examples (title and short text) to show a Projects strip; it stays hidden until then
    faq: { label: "FAQ", title: "Common questions", paragraph: "Short answers to what people usually ask first." },
    contact: { call: "Call us", whatsapp: "WhatsApp", quote: "Request a quote" },
  },
  cta: { tag: "Planning servers or storage?", title: "Tell us what you run today and we will specify what fits it.", button: "Get a quote" },
  seo: {
    title: "Servers & Storage | Hardware & Infrastructure | OVEEQ Saudi Arabia",
    description: "Rack servers, tower servers, blade systems, NAS and SAN storage arrays, specified to your workload and growth trajectory. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
