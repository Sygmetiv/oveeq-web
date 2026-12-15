import type { Service } from "@/lib/content/types";

/**
 * Communication Systems (Hardware & Infrastructure).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the specification rows, sizing questions, environments and delivery steps match how OVEEQ works.
 * TODO(client): confirm every statement in `page` that depends on OVEEQ's real services, ranges and terms.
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
  heroArt: "scene-communication",
  hero: {
    "eyebrow": "Communication Systems",
    "headline": {
      "before": "Communication systems",
      "highlight": "your teams will use."
    },
    "paragraph": "Voice, meeting and collaboration equipment, specified, supplied and installed so it works the first time people use it.",
    "stats": [
      {
        "value": "3",
        "label": "Supply areas"
      },
      {
        "value": "5",
        "label": "Brands we specify"
      },
      {
        "value": "4",
        "label": "Delivery steps"
      }
    ],
    "chips": [
      "Voice and telephony",
      "Meeting rooms and video",
      "Headsets and devices"
    ],
    "chipLinks": [
      {
        "icon": "voice",
        "target": "supply-voice"
      },
      {
        "icon": "meeting",
        "target": "supply-meeting"
      },
      {
        "icon": "headset",
        "target": "supply-headset"
      }
    ]
  },
  // TODO(client): confirm which brands OVEEQ specifies; each is traceable to its own file in content/vendors.
  relatedVendors: ["avaya", "ribbon", "logitech", "cisco", "microsoft"],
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
    "items": [
      {
        "question": "What is the difference between IP telephony and cloud calling?",
        "answer": "IP telephony usually runs on a platform you host at your sites. Cloud calling runs it as a service from the provider. The better fit depends on your sites, your network and how much you want to manage yourself."
      },
      {
        "question": "How do you equip a meeting room?",
        "answer": "We start from the size of the room and how it is used, then choose the camera, audio and display to match. We also check the network points and the meeting platform your team uses."
      },
      {
        "question": "Can our network carry voice and video well?",
        "answer": "Usually, if it is set up for it. We check how busy your links are and whether voice traffic is prioritised, and recommend changes before equipment goes in."
      },
      {
        "question": "How is a move from an old phone system handled?",
        "answer": "We run the new platform alongside the old one, test it with a small group, then move users in stages at times we agree with you. The old system stays available until you are comfortable."
      }
    ],
    "verified": false
  },
  // Composed page sections (components/services/sections). Each is optional: a section shows only when its data exists.
  // TODO(client): confirm the services, the supply descriptions and the brands, and approve every FAQ answer.
  page: {
    "overview": {
      "heading": "Communication systems, specified and supported",
      "highlight": "in Saudi Arabia.",
      "intro": "OVEEQ is based in Riyadh. We specify, supply and support voice, meeting-room and collaboration equipment for Saudi organisations, planned around how your people talk to each other.",
      "points": [
        {
          "icon": "communication",
          "title": "Riyadh-based team",
          "text": "Local engineers who survey, install and support your equipment."
        },
        {
          "icon": "collaboration",
          "title": "Fitted to each room",
          "text": "Equipment chosen for the size and use of every room, office and branch."
        },
        {
          "icon": "managed-it",
          "title": "One accountable team",
          "text": "The same people assess, supply, configure and support it."
        },
        {
          "icon": "system-integration",
          "title": "Vendor independent",
          "text": "We recommend a brand only where it fits your design."
        }
      ],
      "illustration": "communication",
      "illustrationLabel": "Illustration of a desk phone, a video display with two people and a speech bubble",
      "pills": [
        "Voice",
        "Meeting rooms",
        "Devices"
      ],
      "callout": "Already have a phone system or meeting rooms? We review them first. Some equipment can stay and be connected to what is new, and we will tell you which is which and why.",
      "banner": {
        "tagline": "From the first room visit to the first clear call.",
        "cta": "Start with a conversation"
      }
    },
    "challenges": {
      "title": "Communication problems we hear most often",
      "highlight": "most often",
      "paragraph": "Most start as small annoyances that people learn to work around.",
      "items": [
        {
          "title": "Poor or inconsistent call quality",
          "icon": "call"
        },
        {
          "title": "An ageing phone system",
          "icon": "ageing"
        },
        {
          "title": "Meeting rooms that are hard to use",
          "icon": "room"
        },
        {
          "title": "Separate tools for voice and video",
          "icon": "tools"
        },
        {
          "title": "Branches that cannot reach head office easily",
          "icon": "branch"
        }
      ]
    },
    "continuity": {
      "title": "Keep calls and meetings running",
      "highlight": "running",
      "paragraph": "Two habits that keep communication dependable, each planned around the calls and rooms your people cannot work without.",
      "items": [
        {
          "title": "Redundancy and failover",
          "icon": "failover",
          "protects": "Calls and meetings when a link or a server is unavailable.",
          "we": "Plan a second route or a fallback for calls, and write down how it switches.",
          "tested": "We test the fallback in a planned call and confirm it connects."
        },
        {
          "title": "Monitoring",
          "icon": "monitoring",
          "protects": "Your view of platforms, links and devices in daily use.",
          "we": "Set up monitoring, agree what should raise an alert and who sees it.",
          "tested": "We trigger a test alert and confirm the right person receives it."
        }
      ]
    },
    "supply": {
      "title": "Gear we specify, supply and install",
      "highlight": "supply and install",
      "paragraph": "Each area is sized to your sites and delivered with the same four steps.",
      "panels": [
        {
          "title": "Voice and telephony",
          "icon": "voice",
          "blurb": "We choose IP telephony platforms, session border controllers and handsets around your sites and the way calls are routed.",
          "bestFor": "Offices and branches replacing or extending a phone system.",
          "cta": "Ask about voice",
          "items": [
            "IP telephony platforms",
            "Session border controllers",
            "Desk phones and handsets",
            "Calling for Microsoft Teams"
          ]
        },
        {
          "title": "Meeting rooms and video",
          "icon": "meeting",
          "blurb": "We size room systems to the room, from huddle spaces to boardrooms, with the cameras, audio and displays that suit each.",
          "bestFor": "Huddle rooms, meeting rooms and boardrooms.",
          "cta": "Ask about meeting rooms",
          "items": [
            "Conferencing bars",
            "Room systems and cameras",
            "Displays and audio",
            "Support for Microsoft Teams and Zoom"
          ]
        },
        {
          "title": "Headsets and everyday devices",
          "icon": "headset",
          "blurb": "We equip desks and home offices with the headsets and webcams people use every day.",
          "bestFor": "Office and hybrid staff.",
          "cta": "Ask about devices",
          "items": [
            "Headsets",
            "Webcams for business",
            "Speakerphones",
            "Accessories for desk and home"
          ]
        }
      ]
    },
    "capabilities": {
      "title": "Our communication services",
      "highlight": "communication services",
      "paragraph": "What we do around the equipment, from the first room visit to the day-to-day.",
      "layout": "centered",
      "items": [
        {
          "title": "Needs and room assessment",
          "icon": "assess",
          "text": "We visit your rooms and review how people communicate today."
        },
        {
          "title": "Platform selection",
          "icon": "platform",
          "text": "We compare platforms and devices against how your teams actually talk."
        },
        {
          "title": "Installation and cabling",
          "icon": "install",
          "text": "We install and cable equipment tidily, and test every room."
        },
        {
          "title": "Integration with existing systems",
          "icon": "integrate",
          "text": "We connect new equipment to the phone system and meeting tools you already use."
        },
        {
          "title": "Support and device lifecycle",
          "icon": "managed",
          "text": "We support the equipment and plan replacements as it ages."
        }
      ]
    },
    "benefits": {
      "title": "Why well-planned communication pays off",
      "highlight": "pays off",
      "paragraph": "What changes once rooms and phones simply work.",
      "items": [
        {
          "title": "Works the first time",
          "text": "Rooms and phones are tested before handover, so people can just use them.",
          "icon": "resilience",
          "featured": true
        },
        {
          "title": "Clear calls and video",
          "text": "Audio and cameras suited to each room, planned with the network that carries them.",
          "icon": "performance"
        },
        {
          "title": "Simple to use",
          "text": "Rooms behave the same way, so people do not need training for each one.",
          "icon": "security"
        },
        {
          "title": "Room to grow",
          "text": "More rooms, branches and users can be added without starting over.",
          "icon": "growth"
        }
      ],
      "promise": {
        "text": "Equipment tested in the room before anyone needs it.",
        "cta": "Talk to an engineer"
      },
      "featureArt": "calls"
    },
    "brands": {
      "title": "Brands we specify",
      "highlight": "we specify",
      "paragraph": "We pick on fit, not on brand. Open a brand page to see what we do with it.",
      "items": [
        {
          "vendor": "avaya",
          "line": "Telephony and customer experience platforms."
        },
        {
          "vendor": "ribbon",
          "line": "Session border controllers and voice networking."
        },
        {
          "vendor": "logitech",
          "line": "Conferencing bars, room systems and webcams."
        },
        {
          "vendor": "cisco",
          "line": "Collaboration, alongside networking and security."
        },
        {
          "vendor": "microsoft",
          "line": "Microsoft Teams as the calling and meeting platform."
        }
      ]
    },
    "process": {
      "title": "Four steps from room visit to support",
      "highlight": "room visit to support",
      "paragraph": "The same path every time, so you always know what comes next.",
      "steps": [
        {
          "title": "Assess rooms and needs",
          "text": "We visit your sites and map how people call and meet today.",
          "icon": "assess"
        },
        {
          "title": "Choose and design",
          "text": "We select platforms and devices and draw each room.",
          "icon": "plan"
        },
        {
          "title": "Supply and configure",
          "text": "We source the equipment, stage it and configure it before it reaches you.",
          "icon": "procure"
        },
        {
          "title": "Install, test and support",
          "text": "We install, test every room and stay available for changes.",
          "icon": "deploy"
        }
      ]
    },
    "related": {
      "title": "Services that go with this one",
      "highlight": "go with this one",
      "paragraph": "These are the services most often planned alongside it.",
      "slugs": [
        "networking",
        "workstations",
        "power-dc"
      ]
    },
    "faq": {
      "title": "Common questions",
      "paragraph": "Short answers to what people usually ask first."
    },
    "contact": {
      "call": "Call us",
      "whatsapp": "WhatsApp",
      "quote": "Request a quote"
    }
  },
  cta: { tag: "Updating how your teams talk?", title: "Tell us about your offices and meeting rooms and we will suggest a fitting set-up.", button: "Get a quote" },
  seo: {
    title: "Communication Systems | Hardware & Infrastructure | OVEEQ Saudi Arabia",
    description: "IP telephony, unified communications platforms, video conferencing infrastructure, and intercom systems. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
