import type { Service } from "@/lib/content/types";

/**
 * Power & Data Centre Infrastructure (Hardware & Infrastructure).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the specification rows, sizing questions, environments and delivery steps match how OVEEQ works.
 * TODO(client): the original card text (`summary`) says "ensuring continuous uptime"; confirm or soften it, because we make no uptime claims.
 * TODO(client): confirm every statement in `page` that depends on OVEEQ's real services, ranges and terms.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const powerDc: Service = {
  slug: "power-dc",
  pillarSlug: "hardware-infrastructure",
  order: 6,
  name: "Power & Data Centre Infrastructure",
  legacyId: "svc-power-dc",
  icon: "power-dc",
  art: "power-dc",
  summary: "UPS systems, PDUs, precision cooling, structured cabling, and rack enclosures, planned together as one stable home for your equipment.",
  heroArt: "scene-power",
  hero: {
    "eyebrow": "Power & Data Centre Infrastructure",
    "headline": {
      "before": "Power and cooling",
      "highlight": "behind every rack."
    },
    "paragraph": "Power protection, cooling and cabling for server rooms and data centres, planned together so your equipment has a stable home.",
    "stats": [
      {
        "value": "3",
        "label": "Supply areas"
      },
      {
        "value": "2",
        "label": "Brands we specify"
      },
      {
        "value": "4",
        "label": "Delivery steps"
      }
    ],
    "chips": [
      "Power protection",
      "Cooling and racks",
      "Cabling and monitoring"
    ],
    "chipLinks": [
      {
        "icon": "power",
        "target": "supply-power"
      },
      {
        "icon": "cooling",
        "target": "supply-cooling"
      },
      {
        "icon": "cableplant",
        "target": "supply-cableplant"
      }
    ]
  },
  // TODO(client): confirm which brands OVEEQ specifies; each is traceable to its own file in content/vendors.
  relatedVendors: ["schneider-electric", "panduit"],
  blocks: {
    kind: "hardware",
    code: "HW-06",
    appliesTo: ["Server rooms", "Data centres", "Network and communication rooms", "Branch equipment cabinets"],
    specs: [
      {
        item: "Power load",
        look: "The total power the equipment draws today, with room for what you will add.",
        options: ["Per-rack load", "Phases", "Growth margin"],
      },
      {
        item: "UPS and batteries",
        look: "How long equipment keeps running when mains power is lost, and how it shuts down safely.",
        options: ["Online UPS", "Modular UPS", "Battery runtime"],
      },
      {
        item: "Power distribution",
        look: "How power reaches each device inside the rack.",
        options: ["Metered PDUs", "Switched PDUs", "Dual feeds"],
      },
      {
        item: "Cooling",
        look: "Removing the heat the equipment makes, matched to the room and the load.",
        options: ["Precision cooling", "In-row cooling", "Containment"],
      },
      {
        item: "Racks and cabling",
        look: "Enclosures and structured cabling that keep the room tidy and serviceable.",
        options: ["Rack enclosures", "Structured cabling", "Cable management"],
      },
      {
        item: "Monitoring",
        look: "Seeing power, temperature and alarms before they become problems.",
        options: ["Environmental sensors", "Power monitoring", "Alerts"],
      },
    ],
    sizingQuestions: [
      "How much power does the equipment draw today, and what will you add?",
      "How long should equipment run on batteries before it shuts down safely?",
      "Is there a generator or a second power feed?",
      "What cooling does the room have, and how is the heat removed?",
      "How many racks will the room hold, and how will cables reach them?",
      "Who monitors power and temperature, and how are they alerted?",
    ],
    environments: [
      {
        title: "Small server room",
        text: "One or two racks with a UPS, a PDU and a room cooling unit, kept simple and clearly labelled.",
      },
      {
        title: "Network and communication rooms",
        text: "Compact rooms or cabinets where power, cooling and cable routing share limited space.",
      },
      {
        title: "Dedicated data centre",
        text: "Several racks with managed power, precision cooling and structured cabling planned together.",
      },
    ],
    deliveryPath: [
      {
        title: "Discover",
        text: "We survey the room, measure the load and note the power and cooling already in place.",
      },
      {
        title: "Design",
        text: "We plan racks, power, cooling and cabling together and share a layout for review.",
      },
      {
        title: "Deploy",
        text: "We install racks, power and cabling, and test the changeover to battery power.",
      },
      {
        title: "Support",
        text: "We document the room and help with monitoring, expansion and maintenance planning.",
      },
    ],
  },
  faq: {
    "items": [
      {
        "question": "How much backup power does a room need?",
        "answer": "It is worked out from the equipment in the room. We add up what it draws, decide how long it must keep running, and allow for growth. An engineer then confirms the size against the actual load."
      },
      {
        "question": "When should we add cooling?",
        "answer": "When temperatures creep up, when some racks run hotter than others, or when new equipment adds heat the room was not built for. Better airflow sometimes solves it before new cooling is needed."
      },
      {
        "question": "Should we use copper or fibre cabling?",
        "answer": "Copper suits shorter runs to devices and desks. Fibre suits longer or higher-capacity links between rooms and floors. Many sites use both, and we plan which goes where."
      },
      {
        "question": "Can a room be upgraded without downtime?",
        "answer": "Often, by staging the work. We bring new power, cooling or cabling in alongside the old, and move equipment over circuit by circuit at times we agree with you."
      }
    ],
    "verified": false
  },
  // Composed page sections (components/services/sections). Each is optional: a section shows only when its data exists.
  // TODO(client): confirm the services, the supply descriptions and the brand list, and approve every FAQ answer.
  page: {
    "overview": {
      "heading": "Power and data centre infrastructure, specified and supported",
      "highlight": "in Saudi Arabia.",
      "intro": "OVEEQ is based in Riyadh. We specify, supply and support power, cooling and cabling for Saudi organisations, planned together around the equipment your room has to carry.",
      "points": [
        {
          "icon": "power-dc",
          "title": "Riyadh-based team",
          "text": "Local engineers who survey, install and support your equipment."
        },
        {
          "icon": "data-analytics",
          "title": "Sized to your load",
          "text": "Chosen around the equipment you run, the room you have and how you will grow."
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
      "illustration": "power",
      "illustrationLabel": "Illustration of a UPS, a rack, a cooling fan and cables",
      "pills": [
        "Power",
        "Cooling",
        "Cabling"
      ],
      "callout": "Already have a server room? We review it first. Some of it can be kept and tidied, other parts are better replaced, and we will tell you which is which and why.",
      "banner": {
        "tagline": "From the first load check to the last labelled cable.",
        "cta": "Start with a conversation"
      }
    },
    "challenges": {
      "title": "Room problems we hear most often",
      "highlight": "most often",
      "paragraph": "Most start small and grow until a rack runs out of room.",
      "items": [
        {
          "title": "Overloaded rooms",
          "icon": "capacity"
        },
        {
          "title": "No clean power or backup",
          "icon": "power"
        },
        {
          "title": "Heat building up",
          "icon": "heat"
        },
        {
          "title": "Untidy cabling that is hard to trace",
          "icon": "tangle"
        },
        {
          "title": "No view of power and temperature",
          "icon": "visibility"
        }
      ]
    },
    "continuity": {
      "title": "Keep the room running when things fail",
      "highlight": "when things fail",
      "paragraph": "Two habits that keep a room dependable, each planned around the equipment your business cannot run without.",
      "items": [
        {
          "title": "Backup power",
          "icon": "continuity",
          "protects": "The equipment your business cannot run without.",
          "we": "Work out the load, size the UPS and runtime to it, and plan how power is switched.",
          "tested": "We run a planned power-loss test and confirm the equipment carries on."
        },
        {
          "title": "Environmental monitoring",
          "icon": "monitoring",
          "protects": "Your view of power, temperature and humidity in the room.",
          "we": "Add sensors and management software, agree alert thresholds and who is told.",
          "tested": "We trigger a test alert and confirm the right person receives it."
        }
      ]
    },
    "supply": {
      "title": "Gear we specify, supply and install",
      "highlight": "supply and install",
      "paragraph": "Each area is sized to your room and delivered with the same four steps.",
      "panels": [
        {
          "title": "Power protection",
          "icon": "power",
          "blurb": "We size UPS systems and power distribution to the load of the room, and plan how backup power is switched in.",
          "bestFor": "Server rooms, comms rooms and data centres.",
          "cta": "Ask about power",
          "items": [
            "UPS systems",
            "Power distribution units",
            "Battery backup and runtime",
            "Backup power planning"
          ]
        },
        {
          "title": "Cooling and racks",
          "icon": "cooling",
          "blurb": "We plan racks and airflow together so equipment stays at a steady temperature, and add cooling where the room needs it.",
          "bestFor": "Rooms that are filling up or running warm.",
          "cta": "Ask about cooling",
          "items": [
            "Racks and enclosures",
            "Precision cooling",
            "Airflow management",
            "Cable-friendly cabinets"
          ]
        },
        {
          "title": "Cabling and monitoring",
          "icon": "cableplant",
          "blurb": "We lay structured copper and fibre cabling and add monitoring, so the room is tidy, labelled and easy to watch.",
          "bestFor": "New rooms and rooms being tidied up.",
          "cta": "Ask about cabling",
          "items": [
            "Structured copper cabling",
            "Fibre cabling and pathways",
            "Patching and labelling",
            "Power and environment monitoring",
            "Management software"
          ]
        }
      ]
    },
    "capabilities": {
      "title": "Our power and room services",
      "highlight": "power and room services",
      "paragraph": "What we do around the hardware, from the first load check to maintenance.",
      "layout": "centered",
      "items": [
        {
          "title": "Room and load assessment",
          "icon": "assess",
          "text": "We measure what the room carries today and what it can take."
        },
        {
          "title": "Design and layout",
          "icon": "design",
          "text": "We plan racks, power, cooling and cable routes together."
        },
        {
          "title": "Supply and installation",
          "icon": "install",
          "text": "We supply and install the equipment and test it in place."
        },
        {
          "title": "Cabling and labelling",
          "icon": "labelling",
          "text": "We run, label and document cables so they are easy to trace."
        },
        {
          "title": "Monitoring and maintenance",
          "icon": "monitor",
          "text": "We set up monitoring and keep the room in good order."
        }
      ]
    },
    "benefits": {
      "title": "Why a well-planned room pays off",
      "highlight": "pays off",
      "paragraph": "What changes once the room is designed as one system.",
      "items": [
        {
          "title": "Power that holds up",
          "text": "When mains power fails, planned backup keeps the right equipment running.",
          "icon": "resilience",
          "featured": true
        },
        {
          "title": "Steady temperatures",
          "text": "Airflow and cooling planned together keep equipment in a steady range.",
          "icon": "performance"
        },
        {
          "title": "Tidy and traceable",
          "text": "Labelled cabling makes faults quicker to find and changes quicker to make.",
          "icon": "security"
        },
        {
          "title": "Room to grow",
          "text": "Power, cooling and rack space are planned for the next stage, not just today.",
          "icon": "growth"
        }
      ],
      "promise": {
        "text": "A room designed as one system: power, cooling and cabling together.",
        "cta": "Talk to an engineer"
      }
    },
    "brands": {
      "title": "Brands we specify",
      "highlight": "we specify",
      "paragraph": "We pick on fit, not on brand. Open a brand page to see what we do with it.",
      "items": [
        {
          "vendor": "schneider-electric",
          "line": "UPS, racks, power distribution and monitoring."
        },
        {
          "vendor": "panduit",
          "line": "Structured cabling, cabinets and pathways."
        }
      ]
    },
    "process": {
      "title": "Four steps from load check to support",
      "highlight": "load check to support",
      "paragraph": "The same path every time, so you always know what comes next.",
      "steps": [
        {
          "title": "Assess the room and load",
          "text": "We measure the equipment, power and cooling you have today.",
          "icon": "assess"
        },
        {
          "title": "Design the layout",
          "text": "We plan racks, power, cooling and cable routes together.",
          "icon": "plan"
        },
        {
          "title": "Supply and install",
          "text": "We source and install the equipment, staging the work around your operations.",
          "icon": "procure"
        },
        {
          "title": "Test, label and support",
          "text": "We test every circuit, label the cabling and hand over records.",
          "icon": "deploy"
        }
      ]
    },
    "related": {
      "title": "Services that go with this one",
      "highlight": "go with this one",
      "paragraph": "These are the services most often planned alongside it.",
      "slugs": [
        "servers-storage",
        "networking",
        "security-appliances"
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
  cta: { tag: "Building or upgrading a server room?", title: "Share the room and the load and we will plan power, cooling and cabling together.", button: "Get a quote" },
  seo: {
    title: "Power & Data Centre Infrastructure | Hardware & Infrastructure | OVEEQ Saudi Arabia",
    description: "Power, cooling, structured cabling and rack enclosures for server rooms and data centres, planned together by OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
