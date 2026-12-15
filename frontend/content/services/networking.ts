import type { Service } from "@/lib/content/types";

/**
 * Networking Equipment (Hardware & Infrastructure).
 * TODO(client): approve the hero wording, the related technology brands and the call to action.
 * TODO(client): approve every FAQ answer before `faq.verified` is set to true (FAQ JSON-LD is only written then).
 * TODO(i18n): add the Arabic text under `ar`. Not translated yet.
 * TODO(client): confirm the specification rows, sizing questions, environments and delivery steps match how OVEEQ works.
 * TODO(client): confirm every statement in `page` that depends on OVEEQ's real services, ranges and terms (marked below).
 * `summary` is the original card text from the old Services page: keep it as the base copy.
 */
export const networking: Service = {
  slug: "networking",
  pillarSlug: "hardware-infrastructure",
  order: 2,
  name: "Networking Equipment",
  legacyId: "svc-networking",
  icon: "networking",
  art: "networking",
  summary: "Managed switches, routers, wireless access points, and SD-WAN solutions for offices, campuses, and multi-site organisations.",
  heroArt: "scene-networking",
  hero: {
    eyebrow: "Networking Equipment",
    headline: { before: "Networks that stay", highlight: "simple to run." },
    paragraph: "Switches, wireless and security gear, specified, supplied and installed for offices, campuses and multi-site organisations across Saudi Arabia, and designed so the network is easy to understand and easy to grow.",
    stats: [
      { value: "3", label: "Supply areas" },
      { value: "10", label: "Brands we specify" },
      { value: "4", label: "Delivery steps" },
    ],
    chips: ["Switching", "Wireless", "Security and delivery", "Cabling and power"],
    chipLinks: [
      { icon: "switching", target: "supply-switching" },
      { icon: "wireless", target: "supply-wireless" },
      { icon: "security", target: "supply-security" },
      { icon: "cabling", target: "supply-cabling" },
    ],
  },
  // TODO(client): confirm which brands OVEEQ specifies for networking. Firewall brands also appear on the Security Appliances page; cabling brands on Power & Data Centre.
  relatedVendors: ["hpe-aruba", "cisco", "kemp", "fortinet", "palo-alto-networks", "sophos", "radware", "f5", "panduit"],
  blocks: {
    kind: "hardware",
    code: "HW-02",
    appliesTo: ["Office and campus networks", "Multi-site organisations", "Wireless coverage", "Branch connectivity"],
    specs: [
      {
        item: "Switching",
        look: "Port counts, speeds and power for the devices that connect, with spare capacity for growth.",
        options: ["Access switches", "Core switches", "PoE"],
      },
      {
        item: "Routing and WAN",
        look: "How sites connect to each other and to the internet, and what happens if a link fails.",
        options: ["Routers", "SD-WAN", "Redundant links"],
      },
      {
        item: "Wireless",
        look: "Coverage, capacity and roaming across floors, buildings and outdoor areas.",
        options: ["Access points", "Controllers", "Wi-Fi 6"],
      },
      {
        item: "Segmentation",
        look: "How traffic is kept apart between staff, guests, devices and servers.",
        options: ["VLANs", "Guest network", "Access policies"],
      },
      {
        item: "Management and visibility",
        look: "How the network is configured, monitored and documented.",
        options: ["Central management", "Monitoring", "Configuration backup"],
      },
      {
        item: "Cabling and uplinks",
        look: "The links between switches and floors, matched to the speeds the design needs.",
        options: ["Copper", "Fibre", "Patching"],
      },
    ],
    sizingQuestions: [
      "How many people and devices will connect, and how will that number change?",
      "Which areas need wireless coverage, and what do people do on it?",
      "Which sites must connect to each other, and over what kind of links?",
      "What must keep working if a switch or link fails?",
      "How should staff, guest and device traffic be kept apart?",
      "Who manages the network day to day, and with which tools?",
    ],
    environments: [
      {
        title: "Single office",
        text: "One floor or building with a small number of switches and wireless access points.",
      },
      {
        title: "Campus or large building",
        text: "Several buildings or floors joined by a core, with wireless covering open and enclosed spaces.",
      },
      {
        title: "Multi-site organisation",
        text: "A head office and branches connected by managed links and administered from one place.",
      },
    ],
    deliveryPath: [
      {
        title: "Discover",
        text: "We walk the sites or review plans, and map today's devices, links and pain points.",
      },
      {
        title: "Design",
        text: "We draw the topology and port plan, and list the equipment and cabling it needs.",
      },
      {
        title: "Deploy",
        text: "We install, configure and test switching, routing and wireless, site by site.",
      },
      {
        title: "Support",
        text: "We hand over diagrams and configuration records, and help with changes and growth.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "How do we choose between wired and wireless capacity?",
        answer: "Start from what people do. Fixed desks, printers and equipment that stays put usually belong on cabled ports, while laptops, phones and visitors suit wireless. We count the devices in each group, check how busy each area gets, and size both sides with room to grow.",
      },
      {
        question: "Does an old network have to be replaced completely?",
        answer: "Not usually. We review what you have first. Parts that still do their job can be reconfigured and kept, and parts that are limiting the network are replaced. We tell you which is which and explain why.",
      },
      {
        question: "How is Wi-Fi coverage planned?",
        answer: "With a site survey. We walk the space or work from floor plans, note walls, ceilings and busy areas, then place access points to match. After installation we check coverage again and adjust where needed.",
      },
      {
        question: "How do you change a network with little disruption?",
        answer: "We build and test the new equipment alongside the live network, then move it over in an agreed order, often outside working hours, checking each step. Where a short pause cannot be avoided, we agree the timing with you first.",
      },
    ],
    verified: false,
  },
  // Composed page sections (components/services/sections). Each is optional: a section shows only when its data exists.
  // TODO(client): confirm every statement below that depends on OVEEQ's real terms, ranges and services.
  page: {
    // TODO(client): confirm the Riyadh-based team, the "same people" and vendor-independence statements, and the existing-network review
    overview: {
      heading: "Networking equipment, specified and supported",
      highlight: "in Saudi Arabia.",
      intro: "OVEEQ is based in Riyadh. We specify, supply and support network equipment for Saudi organisations, as part of one vendor-independent design. We map how people and devices connect first, then choose the switches, wireless and security gear that fit.",
      points: [
        { icon: "cyber-consulting", title: "Riyadh-based team", text: "Local engineers who survey, install and support your network." },
        { icon: "data-analytics", title: "Sized to your network", text: "Chosen around how many people, devices and sites you have, and how they will grow." },
        { icon: "managed-it", title: "One accountable team", text: "The same people survey, supply, configure and support it." },
        { icon: "system-integration", title: "Vendor independent", text: "We recommend a brand only where it fits your design." },
      ],
      // TODO(client): approve the picture (OVEEQ-branded switch and access point with cloud, shield and Switching / Wireless / Security labels)
      image: { src: "/assets/images/networking-overview.webp", alt: "A network switch and wireless access point on a glowing platform, with a cloud, an office building and a security shield, labelled Switching, Wireless and Security", width: 1536, height: 1024 },
      illustration: "networking",
      illustrationLabel: "Illustration of a network switch, a wireless access point with signal arcs and a security shield",
      pills: ["Switching", "Wireless", "Security"],
      callout: "Already have a network? We review it first. Some equipment can be reconfigured and kept, other parts are better replaced, and we will tell you which is which and why.",
      banner: { tagline: "From the first site survey to the last patch cable.", cta: "Start with a conversation" },
    },
    challenges: {
      title: "Network problems we hear most often",
      highlight: "most often",
      paragraph: "Most start small and grow until people notice.",
      items: [
        { title: "Slow or unreliable Wi-Fi", icon: "wifi" },
        { title: "Switches that are ageing out", icon: "ageing" },
        { title: "No clear view of what is on the network", icon: "visibility" },
        { title: "Security gaps between sites and remote users", icon: "gap" },
        { title: "Growth that has outrun the design", icon: "growth" },
      ],
    },
    // TODO(client): confirm the monitoring, failover and managed-support scope OVEEQ actually provides
    continuity: {
      title: "Keep the network running when parts fail",
      highlight: "when parts fail",
      paragraph: "Two habits that keep a network dependable, each planned around what your people cannot work without.",
      items: [
        {
          title: "Monitoring",
          icon: "monitoring",
          protects: "Your view of what is happening across switches, wireless and links.",
          we: "Set up central monitoring, agree what should raise an alert and who sees it, and keep configuration backups.",
          tested: "We trigger a test alert and confirm the right person receives it.",
        },
        {
          title: "Redundancy and failover",
          icon: "failover",
          protects: "The links and devices your people cannot work without.",
          we: "Find single points of failure, add a second path or a spare where it makes sense and write down how traffic moves when something stops.",
          tested: "We take a link out of service during a planned test and show the traffic move.",
        },
      ],
    },
    supply: {
      title: "Gear we specify, supply and install",
      highlight: "supply and install",
      paragraph: "Each area is sized to your sites and delivered with the same four steps.",
      panels: [
        {
          title: "Switching and routing",
          icon: "switching",
          // TODO(client): approve the description, "best for" line and button label of each panel, and confirm the ranges OVEEQ can supply
          blurb: "We size ports, speeds and power around the devices that connect, and plan the links between floors and sites.",
          bestFor: "Offices, campuses and multi-site organisations.",
          cta: "Ask about switching",
          items: ["Campus and access switches", "Data-centre switches", "Routers", "SD-WAN", "Structured uplinks"],
        },
        {
          title: "Wireless",
          icon: "wireless",
          blurb: "We survey the space first, then place access points to match how people actually use it.",
          bestFor: "Open offices, campuses and outdoor areas.",
          cta: "Ask about wireless",
          items: ["Indoor access points", "Outdoor access points", "Controllers or cloud management", "Wireless site surveys"],
        },
        {
          title: "Security and delivery",
          icon: "security",
          blurb: "We specify the gear that sits between your network and everything else, and keeps applications reachable.",
          bestFor: "Organisations with public applications, remote staff or several sites.",
          cta: "Ask about security",
          // Firewalls are covered in depth on the Security Appliances page.
          items: ["Next-generation firewalls", "Load balancers and application delivery", "Web application firewalls", "Remote-access gateways"],
        },
      ],
      // TODO(client): confirm which cabling and power items OVEEQ supplies itself and which come through partners (see Power & Data Centre Infrastructure)
      strip: {
        title: "Cabling and power",
        icon: "cabling",
        blurb: "Structured cabling, racks and the power behind them, planned with the network.",
        cta: "Ask about cabling",
        items: ["Structured cabling", "Racks and enclosures", "PoE power", "UPS and power distribution"],
      },
    },
    // TODO(client): confirm these five services are the ones OVEEQ delivers, and approve each description
    capabilities: {
      title: "Our networking services",
      highlight: "networking services",
      paragraph: "What we do for your network, whether it is new, growing or already running.",
      layout: "centered",
      items: [
        { title: "Network optimisation", icon: "optimise", text: "We improve a network you already run, including adding SD-WAN where it helps." },
        { title: "Wireless network solutions", icon: "wireless", text: "We plan and deliver Wi-Fi that covers every area and stays dependable." },
        { title: "Cybersecurity and network protection", icon: "protection", text: "We stop threats early, before they can spread across your network." },
        { title: "Network design and implementation", icon: "design", text: "We build the network around how your business works and grows." },
        { title: "Managed network services", icon: "managed", text: "We take day-to-day network management off your team." },
      ],
    },
    benefits: {
      title: "Why a well-designed network pays off",
      highlight: "pays off",
      paragraph: "What changes once the network fits the way you work.",
      featureArt: "network",
      items: [
        { title: "Performance", icon: "performance", text: "Wired and wireless connections keep up with the busiest part of the day." },
        { title: "Security built in", icon: "security", text: "Segmentation and access rules are part of the design, not added afterwards." },
        { title: "Reliability", icon: "resilience", featured: true, text: "One failed switch or link does not stop the business, because the design plans for it." },
        { title: "Room to grow", icon: "growth", text: "Ports, capacity and expansion paths are planned in, so new floors and sites fit without a redesign." },
      ],
      // TODO(client): approve the promise line
      promise: { text: "A network designed for your sites, planned for failure and ready to grow.", cta: "Talk to an engineer" },
    },
    brands: {
      title: "Brands we specify",
      highlight: "we specify",
      paragraph: "We pick on fit, not on brand. Open a brand page to see what we do with it.",
      columns: 4,
      // TODO(client): confirm the brands OVEEQ specifies and approve each one-line description. Cisco Meraki has no vendor page or logo file yet: it shows a text mark and links to the Cisco page.
      items: [
        { vendor: "hpe-aruba", line: "Switching, wireless and SD-WAN." },
        { vendor: "cisco", line: "Networking, security and collaboration." },
        { vendor: "cisco-meraki", mark: "Meraki", linkVendor: "cisco", line: "Cloud-managed networking from one dashboard." },
        { vendor: "kemp", line: "Application delivery and load balancing." },
        { vendor: "fortinet", line: "Firewalls and network security." },
        { vendor: "palo-alto-networks", line: "Next-generation firewalls and cloud security." },
        { vendor: "sophos", line: "Endpoint and network security." },
        { vendor: "radware", line: "Application delivery and web application firewall." },
        { vendor: "f5", line: "Application delivery and application security." },
        { vendor: "panduit", line: "Structured cabling, cabinets and pathways." },
      ],
    },
    process: {
      title: "Four steps from survey to support",
      highlight: "survey to support",
      paragraph: "The same path every time, so you always know what comes next.",
      steps: [
        { title: "Survey and assess", text: "We walk your sites or review plans, and map today's devices, links and problem areas.", icon: "assess" },
        { title: "Design the network", text: "We draw the topology and port plan, and list the equipment and cabling it needs.", icon: "plan" },
        { title: "Supply and configure", text: "We source the equipment, stage it and configure it before anything reaches your site.", icon: "procure" },
        { title: "Install, test and support", text: "We install and test it, hand over diagrams and records, and stay available for changes.", icon: "deploy" },
      ],
    },
    related: { title: "Services that go with this one", highlight: "go with this one", paragraph: "A network rarely stands alone, so these are the services most often planned with it.", slugs: ["servers-storage", "security-appliances", "power-dc", "managed-it"] },
    faq: { title: "Common questions", paragraph: "Short answers to what people usually ask first." },
    contact: { call: "Call us", whatsapp: "WhatsApp", quote: "Request a quote" },
  },
  cta: { tag: "Planning a network refresh?", title: "Describe your sites and we will propose a design you can read at a glance.", button: "Get a quote" },
  seo: {
    title: "Networking Equipment | Hardware & Infrastructure | OVEEQ Saudi Arabia",
    description: "Managed switches, routers, wireless access points, and SD-WAN solutions for offices, campuses, and multi-site organisations. OVEEQ Technologies, Riyadh, Saudi Arabia.",
  },
};
