import type { Service } from "@/lib/content/types";
import { dataAnalyticsDeploy } from "./digital-content";
import { dataAnalyticsDs } from "./ds-content";

/**
 * Data Analytics & AI Platforms (Digital Solutions).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): approve the use cases, capabilities, architecture and adoption steps, and confirm the platforms in `integrations` are ones you work with.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const dataAnalytics: Service = {
  slug: "data-analytics",
  pillarSlug: "digital-solutions",
  order: 4,
  name: "Data Analytics & AI Platforms",
  legacyId: "svc-data-analytics",
  icon: "data-analytics",
  art: "data-analytics",
  summary: "Business intelligence tools and AI-powered analytics that turn your operational data into decisions.",
  hero: {
    eyebrow: "Digital Solutions",
    headline: { before: "From operational data", highlight: "to decisions." },
    paragraph: "Business intelligence tools and AI-powered analytics platforms that turn the data your operations already produce into reports and insight people can use.",
    stats: [
      { value: "3", label: "Use cases" },
      { value: "6", label: "Capabilities" },
      { value: "4", label: "Adoption steps" },
    ],
  },
  deploy: dataAnalyticsDeploy,
  ds: dataAnalyticsDs,
  relatedVendors: ["microsoft", "red-hat"],
  blocks: {
    kind: "digital",
    useCases: [
      {
        title: "One view of operations",
        story: "Numbers sit in several systems and nobody agrees which is right. We bring the data together and build dashboards from one agreed source.",
        chips: ["Dashboards", "Data connections", "One source"],
      },
      {
        title: "Spotting patterns earlier",
        story: "Teams look back at last month. With AI-assisted analysis they can see trends as they form and ask what is likely to happen next.",
        chips: ["AI-assisted analysis", "Trends", "Forecasting"],
      },
      {
        title: "Reports people actually read",
        story: "Reports arrive late and in formats nobody likes. We build reports that run on a schedule and show what each reader needs to decide.",
        chips: ["Scheduled reports", "Self-service", "Access control"],
      },
    ],
    architecture: {
      inputs: ["Business applications", "Operational systems", "Spreadsheets", "Logs and sensors"],
      platform: "Analytics platform",
      outputs: ["Dashboards", "Scheduled reports", "Alerts and forecasts"],
    },
    capabilities: [
      {
        title: "Data connections",
        text: "Your systems linked to the platform so data arrives without manual copying.",
      },
      {
        title: "Data preparation",
        text: "Records cleaned and combined so the same question gets the same answer everywhere.",
      },
      {
        title: "Dashboards and reports",
        text: "Views designed around the decisions each team makes, not around the data.",
      },
      {
        title: "AI-assisted analysis",
        text: "Tools that point out patterns and unusual changes for people to investigate.",
      },
      {
        title: "Access and governance",
        text: "Clear rules for who can see which data, set up from the start.",
      },
      {
        title: "Training for users",
        text: "Short sessions so teams can build and change their own views.",
      },
    ],
    integrations: ["Microsoft data tools", "Red Hat platforms", "ERP and CRM systems", "Databases", "Spreadsheets"],
    adoptionPath: [
      {
        title: "Find the questions",
        text: "We agree which decisions the data should support and who needs which view.",
      },
      { title: "Connect", text: "We link the source systems and prepare the data." },
      {
        title: "Build",
        text: "We create dashboards and reports with the people who will use them.",
      },
      {
        title: "Extend",
        text: "We add analysis, train users and plan what to measure next.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "Do we need a data warehouse first?",
        answer: "Not always. We start from the questions you need answered and recommend the lightest platform that can answer them.",
      },
      {
        question: "What does AI-powered analytics mean in practice?",
        answer: "Software that looks through your data for patterns and unusual changes. People still decide what to do with what it finds.",
      },
      {
        question: "Can our staff build their own reports?",
        answer: "Yes, within rules you set. We train users and set access so people can create views without changing the data.",
      },
      {
        question: "Which systems can feed the platform?",
        answer: "Most business applications, databases and spreadsheets. We check what you use at the start.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Making more of your data?", title: "Tell us which decisions you want to support and we will suggest where to begin.", button: "Explore options" },
  seo: {
    title: "Data Analytics & AI Platforms | Digital Solutions | OVEEQ Saudi Arabia",
    description: "Business intelligence tools and AI-powered analytics that turn your operational data into decisions. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
