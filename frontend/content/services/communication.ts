import type { Service } from "@/lib/content/types";

/**
 * Communication Systems (Hardware & Infrastructure).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the specification rows, sizing questions, environments and delivery steps match how OVEEQ works.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const communication: Service = {
  slug: "communication",
  pillarSlug: "hardware-infrastructure",
  order: 4,
  name: "Communication Systems",
  legacyId: "svc-communication",
  icon: "communication",
  art: "communication",
  summary: "IP telephony, unified communications platforms, video conferencing infrastructure, and intercom systems.",
  hero: {
    eyebrow: "Hardware & Infrastructure",
    headline: { before: "Communication systems", highlight: "your teams will use." },
    paragraph: "IP telephony, unified communications, video conferencing rooms and intercom, specified for how people in your offices and meeting rooms really talk to each other.",
    stats: [
      { value: "6", label: "Specification areas" },
      { value: "4", label: "Delivery steps" },
      { value: "3", label: "Related brands" },
    ],
  },
  relatedVendors: ["avaya", "ribbon", "logitech"],
  blocks: {
    kind: "hardware",
    code: "HW-04",
    appliesTo: ["Head offices and branches", "Meeting and board rooms", "Reception and call handling", "Multi-site teams"],
    specs: [
      {
        item: "Telephony",
        look: "How many extensions, lines and sites need calling, and how calls are routed.",
        options: ["IP telephones", "Softphones", "SIP trunks"],
      },
      {
        item: "Unified communications",
        look: "Voice, chat, presence and meetings brought together.",
        options: ["Voice and chat", "Presence", "Mobile apps"],
      },
      {
        item: "Video conferencing rooms",
        look: "Cameras, microphones and screens sized to the room and the people in it.",
        options: ["Huddle rooms", "Meeting rooms", "Board rooms"],
      },
      {
        item: "Headsets and peripherals",
        look: "Devices that suit the way each person works.",
        options: ["Headsets", "Speakerphones", "Webcams"],
      },
      {
        item: "Intercom and paging",
        look: "Door, reception and site-wide announcements.",
        options: ["Door intercom", "Paging", "Reception handsets"],
      },
      {
        item: "Network readiness",
        look: "Whether the network is ready to carry voice and video well.",
        options: ["Quality of service", "PoE", "Wireless coverage"],
      },
    ],
    sizingQuestions: [
      "How many people need a phone or softphone, and at how many sites?",
      "Which meeting rooms need video, and how many people use each?",
      "Do you want to keep your existing numbers and lines?",
      "Which other tools, such as chat or email, should communication connect with?",
      "Do any areas need intercom, door entry or paging?",
      "Is the network ready to carry voice and video?",
    ],
    environments: [
      {
        title: "Office and reception",
        text: "Desk telephones or softphones, with a reception that routes calls to the right person.",
      },
      {
        title: "Meeting and board rooms",
        text: "Rooms with cameras, microphones and screens that make remote participants easy to see and hear.",
      },
      {
        title: "Multi-site business",
        text: "Sites that share one communication platform so staff can reach each other simply.",
      },
    ],
    deliveryPath: [
      {
        title: "Discover",
        text: "We note how people call and meet today and where it frustrates them.",
      },
      {
        title: "Design",
        text: "We specify the phone system, the room equipment and the network changes they need.",
      },
      {
        title: "Deploy",
        text: "We install, configure and test calling and each meeting room, with short guidance for users.",
      },
      {
        title: "Support",
        text: "We hand over administration notes and help with changes and extra rooms.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "Can we keep our existing phone numbers?",
        answer: "Usually, yes. Moving numbers depends on your current provider, and we check the details with you before planning the change.",
      },
      {
        question: "Do we need new equipment in every meeting room?",
        answer: "Not always. We look at each room's size and use, and recommend only what the room needs.",
      },
      {
        question: "Can this work with the collaboration tools we already use?",
        answer: "Often, yes. We check compatibility with your current tools first. Our Collaboration Platforms service covers the software side.",
      },
      {
        question: "Who looks after the system once it is installed?",
        answer: "Your team can administer it with the notes we hand over, or we can discuss support with you. We agree this for each project.",
      },
    ],
    verified: false,
  },
  cta: { tag: "Updating how your teams talk?", title: "Tell us about your offices and meeting rooms and we will suggest a fitting set-up.", button: "Get a quote" },
  seo: {
    title: "Communication Systems | Hardware & Infrastructure | OVEEQ Saudi Arabia",
    description: "IP telephony, unified communications platforms, video conferencing infrastructure, and intercom systems. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
