import type { Service } from "@/lib/content/types";
import { cyberSoftwareDeploy } from "./digital-content";
import { cyberSoftwareDs } from "./ds-content";

/**
 * Cybersecurity Software (Digital Solutions).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): approve the use cases, capabilities, architecture and adoption steps, and confirm the platforms in `integrations` are ones you work with.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const cyberSoftware: Service = {
  slug: "cyber-software",
  pillarSlug: "digital-solutions",
  order: 2,
  name: "Cybersecurity Software",
  legacyId: "svc-cyber-software",
  icon: "cyber-software",
  art: "cyber-software",
  summary: "Endpoint protection, email security, identity management, data loss prevention, and SIEM platforms, managed as a cohesive stack.",
  hero: {
    eyebrow: "Digital Solutions",
    headline: { before: "Security software", highlight: "managed as one stack." },
    paragraph: "Endpoint protection, email security, identity management, data loss prevention and SIEM platforms, selected to work together and managed as a cohesive stack.",
    stats: [
      { value: "4", label: "Use cases" },
      { value: "6", label: "Capabilities" },
      { value: "4", label: "Adoption steps" },
    ],
  },
  deploy: cyberSoftwareDeploy,
  ds: cyberSoftwareDs,
  relatedVendors: ["crowdstrike", "sophos", "kaspersky", "trend-micro", "beyondtrust", "barracuda", "linkshadow", "gfi-software", "fortinet", "palo-alto-networks"],
  blocks: {
    kind: "digital",
    useCases: [
      {
        title: "Protecting laptops and servers",
        story: "Staff work on laptops in the office and on the road. We select endpoint protection that suits those devices and set it up so alerts reach one place.",
        chips: ["Endpoint protection", "Device policies", "Alerting"],
      },
      {
        title: "Stopping risky email",
        story: "Most attacks begin with a message. We set up email security that checks what arrives and what leaves, and help staff understand what is held back.",
        chips: ["Email security", "Data loss prevention"],
      },
      {
        title: "Controlling who gets in",
        story: "People use many systems with many passwords. We bring sign-in under one identity platform and decide who may reach what, with extra checks for sensitive access.",
        chips: ["Identity management", "Privileged access"],
      },
      {
        title: "Seeing what is happening",
        story: "Logs sit in separate tools nobody reads. We connect them to a SIEM platform so unusual activity can be seen, reviewed and acted on.",
        chips: ["SIEM", "Log collection", "Reviews"],
      },
    ],
    architecture: {
      inputs: ["Laptops and servers", "Email", "User identities", "Network and cloud logs"],
      platform: "Security software stack",
      outputs: ["Alerts in one place", "Blocked threats", "Access decisions", "Review reports"],
    },
    capabilities: [
      {
        title: "Endpoint protection",
        text: "Software on laptops and servers that spots and stops harmful activity, chosen to suit your devices.",
      },
      {
        title: "Email security",
        text: "Checks on incoming and outgoing mail for harmful links, attachments and impersonation.",
      },
      {
        title: "Identity management",
        text: "One way to sign in and a clear record of who can reach which system.",
      },
      {
        title: "Data loss prevention",
        text: "Rules that stop sensitive information leaving by routes you have not approved.",
      },
      {
        title: "SIEM platforms",
        text: "Logs from your systems gathered in one place, so unusual activity can be reviewed.",
      },
      {
        title: "One managed stack",
        text: "Tools are chosen to work together and managed as a whole, instead of as unrelated products.",
      },
    ],
    integrations: ["CrowdStrike", "Sophos", "Trend Micro", "BeyondTrust", "Directory services", "Ticketing tools"],
    adoptionPath: [
      {
        title: "Review",
        text: "We list the tools you run today and where the gaps and overlaps are.",
      },
      {
        title: "Select",
        text: "We shortlist software that fits your environment and agree the stack with you.",
      },
      {
        title: "Deploy",
        text: "We install and configure each tool in stages and connect their alerts.",
      },
      {
        title: "Operate",
        text: "We tune settings, review alerts with your team and plan improvements.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "Do we need all five kinds of software?",
        answer: "Not necessarily. We start from the risks that matter most to you and add tools where they close a real gap.",
      },
      {
        question: "Can you work with security tools we already own?",
        answer: "Yes. We review what you have first and keep what works, so you do not pay twice for the same job.",
      },
      {
        question: "Who watches the alerts?",
        answer: "Your team can, or our Security Operations service can watch them for you. We agree that when we design the stack.",
      },
      {
        question: "Is this the same as a security review?",
        answer: "No. A review looks at where you stand. This service selects and runs software. The two work well together.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Rationalising your security tools?", title: "Tell us what you run today and we will suggest what to keep, change or retire.", button: "Explore options" },
  seo: {
    title: "Cybersecurity Software | Digital Solutions | OVEEQ Saudi Arabia",
    description: "Endpoint protection, email security, identity management, data loss prevention, and SIEM platforms, managed as a cohesive stack. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
