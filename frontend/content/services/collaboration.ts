import type { Service } from "@/lib/content/types";
import { collaborationDeploy } from "./digital-content";
import { collaborationDs } from "./ds-content";

/**
 * Collaboration Platforms (Digital Solutions).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): approve the use cases, capabilities, architecture and adoption steps, and confirm the platforms in `integrations` are ones you work with.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const collaboration: Service = {
  slug: "collaboration",
  pillarSlug: "digital-solutions",
  order: 3,
  name: "Collaboration Platforms",
  legacyId: "svc-collaboration",
  icon: "collaboration",
  art: "collaboration",
  summary: "Unified communication tools, productivity suites, and digital workplace solutions, configured for how your teams work.",
  hero: {
    eyebrow: "Digital Solutions",
    headline: { before: "Collaboration tools", highlight: "set up for how you work." },
    paragraph: "Unified communication tools, productivity suites and digital workplace solutions, set up around the way your teams meet, share and decide.",
    stats: [
      { value: "4", label: "Use cases" },
      { value: "5", label: "Capabilities" },
      { value: "4", label: "Adoption steps" },
    ],
  },
  deploy: collaborationDeploy,
  ds: collaborationDs,
  relatedVendors: ["microsoft", "avaya", "ribbon", "logitech"],
  blocks: {
    kind: "digital",
    useCases: [
      {
        title: "Meetings that work in every room",
        story: "Some people sit in a boardroom and some join from home. We choose room equipment and meeting software so everyone can see, hear and share in the same way.",
        chips: ["Meeting rooms", "Video", "Screen sharing"],
      },
      {
        title: "One place to share and decide",
        story: "Files sit in email and decisions in chat. We set up a shared workspace where teams keep documents, discussions and tasks together.",
        chips: ["Productivity suite", "Shared files", "Teams"],
      },
      {
        title: "Calls that reach the right person",
        story: "Customers ring a number and the call goes nowhere useful. We configure telephony and routing so calls reach people wherever they work.",
        chips: ["Telephony", "Call routing", "Mobile"],
      },
      {
        title: "Working from anywhere",
        story: "People need the same tools at home, on site and travelling. We set up sign-in, devices and access so the workplace follows them.",
        chips: ["Device setup", "Secure sign-in", "Remote access"],
      },
    ],
    architecture: {
      inputs: ["People and teams", "Meeting rooms", "Phones and chat", "Files and documents"],
      platform: "Digital workplace",
      outputs: ["Meetings", "Shared workspaces", "Calls and messages"],
    },
    capabilities: [
      {
        title: "Unified communication",
        text: "Calls, chat and video brought into one set of tools that people can use without training courses.",
      },
      {
        title: "Productivity suites",
        text: "Mail, documents and calendars configured around how your teams share and approve work.",
      },
      {
        title: "Meeting room setup",
        text: "Cameras, microphones and displays selected for each room and tested with the software you use.",
      },
      {
        title: "Telephony",
        text: "Business phone systems set up with call routing that matches how your organisation answers.",
      },
      {
        title: "Access and devices",
        text: "Sign-in and device settings arranged so people can work safely from the office or elsewhere.",
      },
    ],
    integrations: ["Microsoft productivity tools", "Avaya telephony", "Logitech meeting devices", "Sign-in and identity", "Calendars and mail"],
    adoptionPath: [
      { title: "Listen", text: "We learn how your teams meet, share and decide today." },
      {
        title: "Configure",
        text: "We set up the tools and rooms around those habits, not around defaults.",
      },
      {
        title: "Introduce",
        text: "We bring teams in group by group and show them what changes.",
      },
      {
        title: "Refine",
        text: "We gather feedback, adjust settings and fix whatever slows people down.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "Do we have to replace our phone system?",
        answer: "Not always. We look at what you have and advise whether to keep it, connect it to new tools or replace it.",
      },
      {
        question: "Can you equip our meeting rooms?",
        answer: "Yes. We select and install the equipment and test it with the meeting software your teams use.",
      },
      {
        question: "Will staff need training?",
        answer: "We introduce new tools in stages and show people what has changed. The aim is tools that need little explanation.",
      },
      {
        question: "Does this cover remote and hybrid working?",
        answer: "Yes. We set up sign-in, devices and access so people can work in the same way wherever they are.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Improving how teams work together?", title: "Tell us how your teams collaborate today and we will suggest what to change.", button: "Explore options" },
  seo: {
    title: "Collaboration Platforms | Digital Solutions | OVEEQ Saudi Arabia",
    description: "Unified communication tools, productivity suites, and digital workplace solutions, configured for how your teams work. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
