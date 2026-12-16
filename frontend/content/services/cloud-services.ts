import type { Service } from "@/lib/content/types";
import { cloudServicesDeploy } from "./digital-content";
import { cloudServicesDs } from "./ds-content";

/**
 * Cloud Services (Digital Solutions).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): approve the use cases, capabilities, architecture and adoption steps, and confirm the platforms in `integrations` are ones you work with.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const cloudServices: Service = {
  slug: "cloud-services",
  pillarSlug: "digital-solutions",
  order: 1,
  name: "Cloud Services",
  legacyId: "svc-cloud-services",
  icon: "cloud-services",
  art: "cloud-services",
  summary: "Cloud platform procurement, licensing, and architecture design across public and hybrid environments, managed with confidence.",
  hero: {
    eyebrow: "Digital Solutions",
    headline: { before: "Cloud services", highlight: "chosen to fit." },
    paragraph: "Cloud platform procurement, licensing and architecture design across public and hybrid environments, so the platform suits your workloads and you know how it is put together.",
    stats: [
      { value: "3", label: "Use cases" },
      { value: "5", label: "Capabilities" },
      { value: "4", label: "Adoption steps" },
    ],
  },
  deploy: cloudServicesDeploy,
  ds: cloudServicesDs,
  relatedVendors: ["microsoft", "vmware", "red-hat", "veeam", "acronis", "veritas"],
  blocks: {
    kind: "digital",
    useCases: [
      {
        title: "Moving a workload to the cloud",
        story: "An application runs on ageing servers. We compare public, private and hybrid options for it, size the platform and agree how the licence is bought, so the move rests on facts about the workload.",
        chips: ["Workload assessment", "Platform comparison", "Licensing"],
      },
      {
        title: "Running a hybrid estate",
        story: "Some systems must stay on site while others suit the cloud. We design how the two sides connect, where data lives and who manages what, so the estate behaves as one.",
        chips: ["Hybrid design", "Connectivity", "Data placement"],
      },
      {
        title: "Bringing licences under control",
        story: "Subscriptions have built up across departments. We review what is bought, what is used and how each one renews, then agree a simpler arrangement.",
        chips: ["Licence review", "Renewals", "Usage"],
      },
    ],
    architecture: {
      inputs: ["Applications and workloads", "Existing servers and data", "Users and sites"],
      platform: "Public, private or hybrid cloud",
      outputs: ["Right-sized environments", "Managed licences", "Documented architecture"],
    },
    capabilities: [
      {
        title: "Platform procurement",
        text: "We help you compare cloud platforms on fit for your workloads and buy the one that suits, rather than the one that is most familiar.",
      },
      {
        title: "Licensing and renewals",
        text: "Licences are reviewed, matched to real use and tracked, so renewals are planned and not a surprise.",
      },
      {
        title: "Architecture design",
        text: "We draw up how the environment fits together, including networks, identity and data, before anything is built.",
      },
      {
        title: "Public and hybrid environments",
        text: "Workloads can sit in a public cloud, a private one or on site, with the connections between them designed up front.",
      },
      {
        title: "Handover and guidance",
        text: "Your team receives the design and an explanation of it, so they can run and change the platform with confidence.",
      },
    ],
    integrations: ["Microsoft cloud platforms", "VMware environments", "Red Hat platforms", "Identity providers", "Backup tools", "Monitoring tools"],
    adoptionPath: [
      {
        title: "Assess",
        text: "We record your workloads, how they are used and what depends on them.",
      },
      {
        title: "Design",
        text: "We design the platform, the connections and the licensing, and review them with you.",
      },
      {
        title: "Build",
        text: "We set up the environment and move workloads in agreed stages.",
      },
      {
        title: "Review",
        text: "We check how it runs, adjust the design and plan the next renewal with you.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "Do we have to choose between public and private cloud?",
        answer: "No. Many organisations use both, or keep some systems on site. We help you decide what goes where and how the parts connect.",
      },
      {
        question: "Can you help with licences we already hold?",
        answer: "Yes. We review what you hold and what you use, then advise on what to keep, change or retire.",
      },
      {
        question: "Which cloud platforms do you work with?",
        answer: "We draw on several, including Microsoft, VMware and Red Hat, and choose between them on how well they suit your workloads.",
      },
      {
        question: "Who runs the platform afterwards?",
        answer: "That is agreed with you. Your team can run it after handover, or our Managed IT Support service can look after it.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Choosing a cloud platform?", title: "Tell us about your workloads and we will help you compare the options honestly.", button: "Explore options" },
  seo: {
    title: "Cloud Services | Digital Solutions | OVEEQ Saudi Arabia",
    description: "Cloud platform procurement, licensing, and architecture design across public and hybrid environments, managed with confidence. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
