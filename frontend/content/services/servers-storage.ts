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
  summary: "Rack servers, tower servers, blade systems, NAS and SAN storage arrays, specified to your workload and growth trajectory.",
  hero: {
    eyebrow: "Hardware & Infrastructure",
    headline: { before: "Servers and storage,", highlight: "sized to the workload." },
    paragraph: "Rack, tower and blade servers with NAS and SAN storage, specified around the applications you run and the growth you expect, then supplied for sites across Saudi Arabia.",
    stats: [
      { value: "6", label: "Specification areas" },
      { value: "4", label: "Delivery steps" },
      { value: "3", label: "Related brands" },
    ],
  },
  relatedVendors: ["dell", "synology", "exagrid"],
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
        question: "How do you decide between NAS and SAN storage?",
        answer: "It depends on how your applications reach their data. File sharing and backup targets usually suit NAS, while databases and virtual machine clusters often call for SAN or flash. We compare both against your workload before recommending one.",
      },
      {
        question: "Can you work with servers we already own?",
        answer: "Yes. We start by recording what you have, then advise on what can stay, what should be refreshed and how new equipment can sit alongside it.",
      },
      {
        question: "Do you only supply one brand?",
        answer: "No. We work across several infrastructure brands and choose between them on how well they fit your requirement.",
      },
      {
        question: "What do you need from us to prepare a specification?",
        answer: "A list of the applications and data involved, how many people use them, and the room where the equipment will be installed. We can help you gather the rest.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Planning servers or storage?", title: "Tell us what you run today and we will specify what fits it.", button: "Get a quote" },
  seo: {
    title: "Servers & Storage | Hardware & Infrastructure | OVEEQ Saudi Arabia",
    description: "Rack servers, tower servers, blade systems, NAS and SAN storage arrays, specified to your workload and growth trajectory. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
