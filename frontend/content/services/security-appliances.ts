import type { Service } from "@/lib/content/types";

/**
 * Security Appliances (Hardware & Infrastructure).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the specification rows, sizing questions, environments and delivery steps match how OVEEQ works.
 * TODO(client): confirm every statement in `page` that depends on OVEEQ's real services, ranges and terms.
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
  heroArt: "scene-security",
  hero: {
    "eyebrow": "Security Appliances",
    "headline": {
      "before": "Security hardware",
      "highlight": "at the network edge."
    },
    "paragraph": "Firewalls and security appliances, specified, supplied and installed around your traffic and policies, so the edge of your network is protected and easy to manage.",
    "stats": [
      {
        "value": "3",
        "label": "Supply areas"
      },
      {
        "value": "6",
        "label": "Brands we specify"
      },
      {
        "value": "4",
        "label": "Delivery steps"
      }
    ],
    "chips": [
      "Firewalls and gateways",
      "Application and email",
      "Management and monitoring"
    ],
    "chipLinks": [
      {
        "icon": "firewall",
        "target": "supply-firewall"
      },
      {
        "icon": "appprotect",
        "target": "supply-appprotect"
      },
      {
        "icon": "management",
        "target": "supply-management"
      }
    ]
  },
  // TODO(client): confirm which brands OVEEQ specifies; each is traceable to its own file in content/vendors.
  relatedVendors: ["palo-alto-networks", "fortinet", "sophos", "barracuda", "radware", "f5"],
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
    "items": [
      {
        "question": "Is a hardware firewall better than a cloud firewall?",
        "answer": "Neither is better everywhere. A hardware appliance suits a fixed site that needs control close to its traffic, while a cloud service suits remote users and distributed teams. Many organisations use both, and we help you place each where it fits."
      },
      {
        "question": "How do you size an appliance?",
        "answer": "We start from your busiest-hour traffic, the checks you want switched on, the number of connections and sites, and how you expect to grow. The appliance is then chosen with headroom for all of that."
      },
      {
        "question": "How is a firewall replaced with little disruption?",
        "answer": "We build and test the new appliance beside the live one, move the rules across and switch over at a time we agree with you. Where a short pause cannot be avoided, we plan it with you first."
      },
      {
        "question": "Do appliances need subscriptions?",
        "answer": "Often, yes. Features such as threat intelligence, web filtering and updates usually come as subscriptions alongside the hardware. We explain which ones your design needs and why, before you decide."
      }
    ],
    "verified": false
  },
  // Composed page sections (components/services/sections). Each is optional: a section shows only when its data exists.
  // TODO(client): confirm the five services, the supply descriptions and the brand list, and approve every FAQ answer.
  page: {
    "overview": {
      "heading": "Security appliances, specified and supported",
      "highlight": "in Saudi Arabia.",
      "intro": "OVEEQ is based in Riyadh. We specify, supply and support security appliances for Saudi organisations, matched to your traffic, your sites and your policies rather than to a single brand.",
      "points": [
        {
          "icon": "cyber-consulting",
          "title": "Riyadh-based team",
          "text": "Local engineers who assess, install and support your appliances."
        },
        {
          "icon": "security-appliances",
          "title": "Sized to your traffic",
          "text": "Chosen around your bandwidth, the checks you need and how you will grow."
        },
        {
          "icon": "managed-it",
          "title": "One accountable team",
          "text": "The same people assess, configure, migrate and support."
        },
        {
          "icon": "system-integration",
          "title": "Vendor independent",
          "text": "We recommend a brand only where it fits your design."
        }
      ],
      "illustration": "security",
      "illustrationLabel": "Illustration of a firewall appliance with a shield and padlock, linked to three sites",
      "pills": [
        "Firewalls",
        "Applications",
        "Visibility"
      ],
      "callout": "Already have a firewall? We review its rules and sizing first. Some appliances can be tuned and kept, others are better replaced, and we will tell you which is which and why.",
      "banner": {
        "tagline": "From the first rule review to the last policy test.",
        "cta": "Start with a conversation"
      }
    },
    "challenges": {
      "title": "Security problems we hear most often",
      "highlight": "most often",
      "paragraph": "Most start small and grow until someone notices.",
      "items": [
        {
          "title": "Gaps between sites at the network edge",
          "icon": "gap"
        },
        {
          "title": "Firewall rules that have not been reviewed in years",
          "icon": "ageing"
        },
        {
          "title": "Remote users working outside protection",
          "icon": "remote"
        },
        {
          "title": "No clear view of threats and traffic",
          "icon": "visibility"
        },
        {
          "title": "Appliances that no longer match your traffic",
          "icon": "capacity"
        }
      ]
    },
    "continuity": {
      "title": "Keep protection running when parts fail",
      "highlight": "when parts fail",
      "paragraph": "Two habits that keep the edge dependable, each planned around what your people cannot work without.",
      "items": [
        {
          "title": "Monitoring",
          "icon": "monitoring",
          "protects": "Your view of traffic, alerts and policy changes at the edge.",
          "we": "Set up central logging and alerts, agree who sees them and keep configuration backups.",
          "tested": "We trigger a test alert and confirm it reaches the right person."
        },
        {
          "title": "Redundancy and failover",
          "icon": "failover",
          "protects": "Internet access and protected traffic when one appliance or link stops.",
          "we": "Plan paired appliances or a second path where it makes sense, and write down how traffic moves.",
          "tested": "We fail one unit over in a planned test and show traffic carrying on."
        }
      ]
    },
    "supply": {
      "title": "Gear we specify, supply and install",
      "highlight": "supply and install",
      "paragraph": "Each area is sized to your sites and delivered with the same four steps.",
      "panels": [
        {
          "title": "Firewalls and secure gateways",
          "icon": "firewall",
          "blurb": "We size throughput, inspection features and ports for your busiest hour, for the head office edge, branches and data-centre segments.",
          "bestFor": "Head offices, branches and segmented data centres.",
          "cta": "Ask about firewalls",
          "items": [
            "Next-generation firewalls",
            "Branch and data-centre models",
            "Remote-access VPN gateways",
            "Secure SD-WAN",
            "High-availability pairs"
          ]
        },
        {
          "title": "Application and email protection",
          "icon": "appprotect",
          "blurb": "We protect the applications and mailboxes your people rely on, with gear placed in front of them.",
          "bestFor": "Organisations with public web applications or heavy email use.",
          "cta": "Ask about protection",
          "items": [
            "Web application firewalls",
            "Application delivery and load balancing",
            "Email security gateways",
            "Network protection for applications"
          ]
        },
        {
          "title": "Management and monitoring",
          "icon": "management",
          "blurb": "We set up central management and logging so one team can see policies, alerts and threats across every appliance.",
          "bestFor": "Organisations with several sites or appliances.",
          "cta": "Ask about management",
          "items": [
            "Central policy management",
            "Logging and reporting",
            "Threat visibility",
            "Alerts routed to your team"
          ]
        }
      ]
    },
    "capabilities": {
      "title": "Our security appliance services",
      "highlight": "security appliance services",
      "paragraph": "What we do around the hardware, from the first review to the day-to-day.",
      "layout": "centered",
      "items": [
        {
          "title": "Security assessment",
          "icon": "assess",
          "text": "We review your edge, rules and traffic to show where the gaps are."
        },
        {
          "title": "Appliance sizing and selection",
          "icon": "sizing",
          "text": "We match appliance models to your traffic, features and growth."
        },
        {
          "title": "Configuration and policy set-up",
          "icon": "policy",
          "text": "We build clean policies and test them before they go live."
        },
        {
          "title": "Migration from old appliances",
          "icon": "migrate",
          "text": "We move rules and connections across carefully, in an agreed order."
        },
        {
          "title": "Managed monitoring and support",
          "icon": "managed",
          "text": "We watch alerts and look after changes once the appliances are live."
        }
      ]
    },
    "benefits": {
      "title": "Why a well-placed appliance pays off",
      "highlight": "pays off",
      "paragraph": "What changes once the edge fits the way you work.",
      "items": [
        {
          "title": "Protection at the edge",
          "text": "Protection sits in front of the systems that matter, not behind them.",
          "icon": "security",
          "featured": true
        },
        {
          "title": "Clear visibility",
          "text": "Logs and alerts show what is happening, so problems are found sooner.",
          "icon": "performance"
        },
        {
          "title": "Fits your traffic",
          "text": "Sized for your busiest hour, so checks do not slow people down.",
          "icon": "resilience"
        },
        {
          "title": "Easier to manage",
          "text": "Policies stay tidy and documented, so changes are quick and safe.",
          "icon": "growth"
        }
      ],
      "promise": {
        "text": "Security sized to your traffic, kept tidy and easy to see.",
        "cta": "Talk to an engineer"
      },
      "featureArt": "network"
    },
    "brands": {
      "title": "Brands we specify",
      "highlight": "we specify",
      "paragraph": "We pick on fit, not on brand. Open a brand page to see what we do with it.",
      "columns": 4,
      "items": [
        {
          "vendor": "palo-alto-networks",
          "line": "Next-generation firewalls and network security platforms."
        },
        {
          "vendor": "fortinet",
          "line": "Firewalls with secure SD-WAN."
        },
        {
          "vendor": "sophos",
          "line": "Firewall with endpoint and email protection."
        },
        {
          "vendor": "barracuda",
          "line": "Firewalls, email and web application protection."
        },
        {
          "vendor": "radware",
          "line": "Application delivery and web application firewall."
        },
        {
          "vendor": "f5",
          "line": "Application delivery and application security."
        }
      ]
    },
    "process": {
      "title": "Four steps from review to support",
      "highlight": "review to support",
      "paragraph": "The same path every time, so you always know what comes next.",
      "steps": [
        {
          "title": "Assess your edge",
          "text": "We map your network edge, traffic and current rules.",
          "icon": "assess"
        },
        {
          "title": "Design the policy",
          "text": "We choose appliances and draft the policy design for your review.",
          "icon": "plan"
        },
        {
          "title": "Supply and configure",
          "text": "We source the appliances, stage them and move rules across carefully.",
          "icon": "procure"
        },
        {
          "title": "Deploy, test and support",
          "text": "We install, test each rule set and hand over documentation.",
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
        "cyber-software",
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
  cta: { tag: "Reviewing your perimeter?", title: "Tell us how your network is laid out and we will recommend the right appliances.", button: "Get a quote" },
  seo: {
    title: "Security Appliances | Hardware & Infrastructure | OVEEQ Saudi Arabia",
    description: "Next-generation firewalls, unified threat management devices, intrusion detection systems, and hardware-based endpoint protection. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
