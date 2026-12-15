import type { Service } from "@/lib/content/types";

/**
 * Workstations & End-User Devices (Hardware & Infrastructure).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the specification rows, sizing questions, environments and delivery steps match how OVEEQ works.
 * TODO(client): confirm every statement in `page` that depends on OVEEQ's real services, ranges and terms.
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const workstations: Service = {
  slug: "workstations",
  pillarSlug: "hardware-infrastructure",
  order: 5,
  name: "Workstations & End-User Devices",
  legacyId: "svc-workstations",
  icon: "workstations",
  art: "workstations",
  summary: "Business-grade desktops, laptops, thin clients, and peripherals, specified for each role in your organisation.",
  heroArt: "scene-workstations",
  hero: {
    "eyebrow": "Workstations & End-User Devices",
    "headline": {
      "before": "The right device",
      "highlight": "for every role."
    },
    "paragraph": "Laptops, desktops and devices matched to each role, configured and deployed ready to work.",
    "stats": [
      {
        "value": "3",
        "label": "Supply areas"
      },
      {
        "value": "4",
        "label": "Brands we specify"
      },
      {
        "value": "4",
        "label": "Delivery steps"
      }
    ],
    "chips": [
      "Laptops and desktops",
      "Displays and peripherals",
      "Specialist workstations"
    ],
    "chipLinks": [
      {
        "icon": "laptop",
        "target": "supply-laptop"
      },
      {
        "icon": "peripherals",
        "target": "supply-peripherals"
      },
      {
        "icon": "specialist",
        "target": "supply-specialist"
      }
    ]
  },
  // TODO(client): confirm which brands OVEEQ specifies; each is traceable to its own file in content/vendors.
  relatedVendors: ["dell", "logitech", "microsoft", "adobe"],
  blocks: {
    kind: "hardware",
    code: "HW-05",
    appliesTo: ["Office staff", "Specialist and technical roles", "Shared and front-desk spaces", "Remote and mobile staff"],
    specs: [
      {
        item: "Role profiles",
        look: "How different roles use computers, so the device matches the work.",
        options: ["Office", "Power user", "Shared use"],
      },
      {
        item: "Form factor",
        look: "Desktop, laptop or thin client, depending on where and how people work.",
        options: ["Desktops", "Laptops", "Thin clients"],
      },
      {
        item: "Performance",
        look: "Processor, memory and graphics for the applications each role runs.",
        options: ["Standard", "Enhanced", "Graphics"],
      },
      {
        item: "Peripherals",
        look: "Monitors, docking stations, keyboards and accessories.",
        options: ["Monitors", "Docking stations", "Headsets"],
      },
      {
        item: "Security and management",
        look: "How devices are protected, enrolled and updated across the organisation.",
        options: ["Disk encryption", "Central management", "Standard image"],
      },
      {
        item: "Lifecycle",
        look: "How devices are delivered, supported and replaced over time.",
        options: ["Warranty term", "Refresh cycle", "Spares"],
      },
    ],
    sizingQuestions: [
      "How many people need a device, and what are their roles?",
      "Which applications does each role run?",
      "Who works from the office, who from home and who on the move?",
      "Do you prefer one standard model or a small range?",
      "How are devices set up and managed today?",
      "When do you expect to replace the current devices?",
    ],
    environments: [
      {
        title: "Standard office",
        text: "A common desktop or laptop for most staff, with a few higher-specification models.",
      },
      {
        title: "Shared and front-desk spaces",
        text: "Thin clients or robust devices that many people use, kept simple to manage and replace.",
      },
      {
        title: "Hybrid workforce",
        text: "Laptops and docking stations that move between home and office with the same standard setup.",
      },
    ],
    deliveryPath: [
      {
        title: "Discover",
        text: "We list the roles and applications and record what you use today.",
      },
      {
        title: "Design",
        text: "We propose a small set of device standards and the accessories that go with them.",
      },
      {
        title: "Deploy",
        text: "We supply the devices, prepare them to your standard and deliver them to your site.",
      },
      {
        title: "Support",
        text: "We help plan warranty cover, spares and the next refresh.",
      },
    ],
  },
  faq: {
    "items": [
      {
        "question": "How do we choose between a laptop and a desktop for a role?",
        "answer": "Start with how and where the person works. People who move between rooms or work away from the office suit laptops, while fixed desks and heavier work often suit desktops. We help you decide role by role."
      },
      {
        "question": "How are refresh cycles planned?",
        "answer": "We list your devices by age and role, then spread renewals over time so the cost and the workload are steady. The schedule is reviewed with you as needs change."
      },
      {
        "question": "How are new devices prepared before delivery?",
        "answer": "We build your standard image, install the software you use, apply your settings and check each device. They arrive ready for the person to sign in."
      },
      {
        "question": "What happens to old devices?",
        "answer": "We can discuss collection and secure data removal when devices are replaced. The exact arrangements depend on the project."
      }
    ],
    "verified": false
  },
  // Composed page sections (components/services/sections). Each is optional: a section shows only when its data exists.
  // TODO(client): confirm the services and the supply descriptions (the Specialist workstations panel has no matching product file yet), and approve every FAQ answer. The disposal and trade-in answer must be confirmed.
  page: {
    "overview": {
      "heading": "End-user devices, specified and supported",
      "highlight": "in Saudi Arabia.",
      "intro": "OVEEQ is based in Riyadh. We specify, supply and support laptops, desktops and peripherals for Saudi organisations, matched to each role and kept consistent across your teams.",
      "points": [
        {
          "icon": "workstations",
          "title": "Riyadh-based team",
          "text": "Local engineers who survey, install and support your equipment."
        },
        {
          "icon": "collaboration",
          "title": "Matched to each role",
          "text": "Devices chosen for what each person does, not one model for everyone."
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
      "illustration": "workstations",
      "illustrationLabel": "Illustration of a monitor, a laptop, a keyboard and a mouse on a desk",
      "pills": [
        "Laptops",
        "Displays",
        "Peripherals"
      ],
      "callout": "Already have a device fleet? We review it first. Some devices can stay in service and others are due for refresh, and we will tell you which is which and why.",
      "banner": {
        "tagline": "From the first role review to the first day at work.",
        "cta": "Start with a conversation"
      }
    },
    "challenges": {
      "title": "Device problems we hear most often",
      "highlight": "most often",
      "paragraph": "Most grow quietly as a fleet is added to over the years.",
      "items": [
        {
          "title": "Mixed and ageing devices",
          "icon": "ageing"
        },
        {
          "title": "Slow onboarding for new staff",
          "icon": "onboard"
        },
        {
          "title": "A fleet that is hard to support",
          "icon": "fleet"
        },
        {
          "title": "Devices that do not fit the job",
          "icon": "mismatch"
        },
        {
          "title": "Lost or unmanaged laptops",
          "icon": "lost"
        }
      ]
    },
    "supply": {
      "title": "Gear we specify, supply and install",
      "highlight": "supply and install",
      "paragraph": "Each area is sized to your teams and delivered with the same four steps.",
      "panels": [
        {
          "title": "Laptops and desktops",
          "icon": "laptop",
          "blurb": "We choose business laptops and desktops for each role and standardise them, so the fleet is easier to support.",
          "bestFor": "Offices, mobile teams and hybrid staff.",
          "cta": "Ask about devices",
          "items": [
            "Business laptops",
            "Business desktops",
            "Standard builds for each role",
            "Configured to your image"
          ]
        },
        {
          "title": "Displays and peripherals",
          "icon": "peripherals",
          "blurb": "We equip desks with the screens, docks and accessories that make a device comfortable to use all day.",
          "bestFor": "Office desks and shared workspaces.",
          "cta": "Ask about peripherals",
          "items": [
            "Monitors",
            "Docking stations",
            "Keyboards and mice",
            "Webcams and headsets"
          ]
        },
        {
          "title": "Specialist workstations",
          "icon": "specialist",
          "blurb": "For design, engineering and data-heavy roles that need more from a machine, we size memory, graphics and storage to the work.",
          "bestFor": "Design, engineering and data-heavy roles.",
          "cta": "Ask about specialist roles",
          "items": [
            "High-performance workstations",
            "Extra memory and storage",
            "Professional graphics",
            "Multi-monitor set-ups"
          ]
        }
      ]
    },
    "capabilities": {
      "title": "Our device services",
      "highlight": "device services",
      "paragraph": "What we do around the hardware, from the first role review to refresh.",
      "layout": "centered",
      "items": [
        {
          "title": "Role and fleet assessment",
          "icon": "assess",
          "text": "We review what each role does and what devices you run today."
        },
        {
          "title": "Device selection",
          "icon": "select",
          "text": "We match devices to roles, so nobody gets a machine that does not fit."
        },
        {
          "title": "Imaging and configuration",
          "icon": "imaging",
          "text": "We build your standard image and prepare every device before delivery."
        },
        {
          "title": "Deployment and onboarding",
          "icon": "deploy",
          "text": "We deliver devices ready to use and help new staff start quickly."
        },
        {
          "title": "Lifecycle and refresh planning",
          "icon": "refresh",
          "text": "We plan when devices are renewed, so refresh is steady, not sudden."
        }
      ]
    },
    "benefits": {
      "title": "Why a standard fleet pays off",
      "highlight": "pays off",
      "paragraph": "What changes once every device suits its role.",
      "items": [
        {
          "title": "A fleet you can support",
          "text": "Fewer models and one standard build make problems quicker to fix.",
          "icon": "resilience",
          "featured": true
        },
        {
          "title": "Fits each role",
          "text": "People get the machine their work needs, not more or less.",
          "icon": "performance"
        },
        {
          "title": "Ready on day one",
          "text": "Devices arrive configured, so new staff can start straight away.",
          "icon": "security"
        },
        {
          "title": "Planned refresh",
          "text": "Renewal follows a schedule, so there are no sudden replacement rounds.",
          "icon": "growth"
        }
      ],
      "promise": {
        "text": "Devices matched to roles, prepared before delivery and easy to support.",
        "cta": "Talk to an engineer"
      },
      "featureArt": "fleet"
    },
    "brands": {
      "title": "Brands we specify",
      "highlight": "we specify",
      "paragraph": "We pick on fit, not on brand. Open a brand page to see what we do with it.",
      "columns": 4,
      "items": [
        {
          "vendor": "dell",
          "line": "Business laptops, desktops and monitors."
        },
        {
          "vendor": "logitech",
          "line": "Webcams and video peripherals for desks and rooms."
        },
        {
          "vendor": "microsoft",
          "line": "Microsoft 365 and Intune device management."
        },
        {
          "vendor": "adobe",
          "line": "Creative Cloud for design and marketing roles."
        }
      ]
    },
    "process": {
      "title": "Four steps from role review to support",
      "highlight": "role review to support",
      "paragraph": "The same path every time, so you always know what comes next.",
      "steps": [
        {
          "title": "Review roles and fleet",
          "text": "We map who does what and which devices you run today.",
          "icon": "assess"
        },
        {
          "title": "Select and design",
          "text": "We choose devices per role and define your standard build.",
          "icon": "plan"
        },
        {
          "title": "Supply and image",
          "text": "We source the devices and prepare them before delivery.",
          "icon": "procure"
        },
        {
          "title": "Deploy and support",
          "text": "We deliver, set up and stay available for changes.",
          "icon": "deploy"
        }
      ]
    },
    "related": {
      "title": "Services that go with this one",
      "highlight": "go with this one",
      "paragraph": "These are the services most often planned alongside it.",
      "slugs": [
        "communication",
        "networking",
        "servers-storage"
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
  cta: { tag: "Equipping a team?", title: "Tell us the roles and we will specify a device standard for each.", button: "Get a quote" },
  seo: {
    title: "Workstations & End-User Devices | Hardware & Infrastructure | OVEEQ Saudi Arabia",
    description: "Business-grade desktops, laptops, thin clients, and peripherals, specified for each role in your organisation. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
