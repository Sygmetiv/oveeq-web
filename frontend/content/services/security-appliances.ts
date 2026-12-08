import type { Service } from "@/lib/content/types";

/**
 * Security Appliances (Hardware & Infrastructure).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the specification rows, sizing questions, environments and delivery steps match how OVEEQ works.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const securityAppliances: Service = {
  slug: "security-appliances",
  pillarSlug: "hardware-infrastructure",
  order: 3,
  name: "Security Appliances",
  legacyId: "svc-security-appliances",
  icon: "security-appliances",
  art: "security-appliances",
  summary: "Next-generation firewalls, unified threat management devices, intrusion detection systems, and hardware-based endpoint protection.",
  hero: {
    eyebrow: "Hardware & Infrastructure",
    headline: { before: "Security hardware", highlight: "at the network edge." },
    paragraph: "Next-generation firewalls, unified threat management, intrusion detection and hardware-based endpoint protection, selected for your traffic and policies rather than for a brand.",
    stats: [
      { value: "6", label: "Specification areas" },
      { value: "4", label: "Delivery steps" },
      { value: "3", label: "Related brands" },
    ],
  },
  relatedVendors: ["fortinet", "palo-alto-networks", "sophos"],
  blocks: {
    kind: "hardware",
    code: "HW-03",
    appliesTo: ["Internet edge and perimeter", "Branch offices", "Data centre segments", "Remote access"],
    specs: [
      {
        item: "Firewall capacity",
        look: "The traffic the firewall must inspect at your busiest time, with the security features switched on.",
        options: ["Next-generation firewalls", "Unified threat management", "Clustered pairs"],
      },
      {
        item: "Inspection features",
        look: "Which checks you need: applications, intrusion prevention, web filtering and more.",
        options: ["Application control", "Intrusion prevention", "Web filtering"],
      },
      {
        item: "Remote access",
        look: "How staff and branches connect in securely from outside.",
        options: ["Site-to-site VPN", "Client VPN", "Zero-trust access"],
      },
      {
        item: "Resilience",
        look: "What happens to traffic if one appliance or link fails.",
        options: ["High-availability pairs", "Dual internet links", "Spare units"],
      },
      {
        item: "Visibility and logging",
        look: "Where logs go and who reads them.",
        options: ["Central logging", "Reporting", "SIEM integration"],
      },
      {
        item: "Hardware-based protection",
        look: "Physical safeguards for devices where software alone is not enough.",
        options: ["Hardware tokens", "Secure boot", "Device encryption"],
      },
    ],
    sizingQuestions: [
      "What internet bandwidth do you have, and how much do you use at the busiest time?",
      "Which security checks must the firewall perform, and are new rules coming?",
      "Who connects remotely, and from where?",
      "What must keep working if the firewall fails?",
      "Where will logs be stored, and who reviews them?",
      "Which sites or network segments should be kept separate from one another?",
    ],
    environments: [
      {
        title: "Head office edge",
        text: "One internet connection and a central firewall protecting the main network.",
      },
      {
        title: "Branches and remote staff",
        text: "Small appliances at each branch and secure access for people who work away from the office.",
      },
      {
        title: "Segmented data centre",
        text: "Internal firewalls that separate servers, management and user networks from each other.",
      },
    ],
    deliveryPath: [
      {
        title: "Discover",
        text: "We map your network edge, traffic and current security rules.",
      },
      {
        title: "Design",
        text: "We choose appliances and draft the policy design for your review.",
      },
      {
        title: "Deploy",
        text: "We install the appliances, move rules across carefully and test each one.",
      },
      {
        title: "Support",
        text: "We document the configuration and help review rules as your needs change.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "What is the difference between a firewall and a unified threat management device?",
        answer: "A firewall controls which traffic may pass. A unified threat management device bundles extra protections, such as web filtering and intrusion prevention, into one appliance. The better fit depends on your size and how many separate tools you want to run.",
      },
      {
        question: "Can you replace our firewall without stopping the office?",
        answer: "We plan the change so the new appliance is built and tested beforehand, then switched over at a time we agree with you first.",
      },
      {
        question: "Do you look after the firewall after installation?",
        answer: "We can hand it over to your team with full documentation, or discuss support options with you. We agree this for each project.",
      },
      {
        question: "Does this replace endpoint security software?",
        answer: "No. Appliances protect the network edge and segments. Software on each device is a separate layer, covered by our Cybersecurity Software service.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Reviewing your perimeter?", title: "Tell us how your network is laid out and we will recommend the right appliances.", button: "Get a quote" },
  seo: {
    title: "Security Appliances | Hardware & Infrastructure | OVEEQ Saudi Arabia",
    description: "Next-generation firewalls, unified threat management devices, intrusion detection systems, and hardware-based endpoint protection. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
