/**
 * Technology categories and vendors (the "Technology" menu).
 *
 * DRAFT COPY: written for review. It deliberately makes no partnership,
 * certification or "authorised reseller" claims: OVEEQ describes itself as
 * vendor-independent and "formalising" vendor relationships. Check every vendor
 * text before launch, and only add partner wording once a status is confirmed.
 *
 * Icons come from components/technology/shared/icons.tsx (reused from the
 * Services page). Logos are the ones already used on the partners page.
 */
import type { IconKey } from "@/components/technology/shared/icons";

export type CategorySlug = "infrastructure" | "cybersecurity" | "software";

export type Item = { icon: IconKey; name: string; desc: string };

export type Step = { icon: IconKey; name: string; desc: string };

export type Category = {
  slug: CategorySlug;
  /** Name exactly as in the menu / partners page */
  name: string;
  /** Services-page pillar variant: light ("pillar") or dark ("pillar pillar-navy") */
  variant: "light" | "navy";
  image: { src: string; alt: string };
  hero: { title: string; accent: string; sub: string };
  landscape: { eyebrow: string; title: string; accent: string; body: string };
  pillar: { title: string; accent: string; desc: string; items: Item[] };
  /** Category-specific way of working (process steps section) */
  process: { eyebrow: string; title: string; accent: string; body: string; steps: Step[] };
  seo: { title: string; description: string };
};

/**
 * Per-vendor colour tokens. Blended with the OVEEQ gradient by CSS variables
 * (see styles/pages/technology-infrastructure.css and VendorThemeProvider).
 * All values are checked for WCAG AA (4.5:1) on their intended background.
 */
export type VendorTheme = {
  /** Brand colour read from the logo as displayed (borders, glows, numbers on dark) */
  accent: string;
  /** Lighter tint of the same hue (OKLCH), for gradient ends and hover */
  accentLight: string;
  /** Deep saturated shade of the hue for hero/section backgrounds */
  accentDeep: string;
  /** Accent for low-opacity glows on dark sections */
  glow: string;
  /** Very light wash of the hue for light sections */
  tint: string;
  /** Accent darkened until it reads at 4.5:1 on tint/white (text on light sections) */
  ink: string;
  /** Accent lightened until it reads at 4.5:1 on the dark hero (text on dark sections) */
  inkOnDark: string;
  /** Primary button gradient start / end (same hue), both >= 4.5:1 against onAccent */
  btnFrom: string;
  btnTo: string;
  /** Button label colour chosen by contrast */
  onAccent: string;
  /** Hero glow opacity in % (default 20). Lower for red/orange brands so the page never reads as an alert screen */
  glowStrength?: number;
};

/** Image with explicit size (next/image needs it to avoid layout shift) */
export type VendorImage = { src: string; alt: string; width: number; height: number };

/**
 * Rich content for a vendor page below the hero (Dell is the pilot). A vendor without `detail`
 * keeps the standard sections. Written so each further vendor only needs data, not code.
 * Quote links are built from `topic` (see quoteHref) so they stay locale-aware.
 */
export type VendorDetail = {
  /** Intro under the hero: headline (title + highlighted accent), paragraph, compact pills and two value points */
  positioning: {
    eyebrow: string;
    title: string;
    accent: string;
    body: string;
    pills: { icon: IconKey; label: string }[];
    points: { icon: IconKey; title: string; desc: string }[];
  };
  /**
   * Partner badge placeholder. EDIT HERE once the client confirms their partner level:
   * set `src` (and `label`) and the badge appears in the intro. Nothing is shown while `src` is empty.
   */
  partnerBadge?: { label: string; src?: string; alt?: string; width?: number; height?: number };
  /** Product categories, shown as large alternating blocks; the overview pills link to them */
  categories: { slug: string; title: string; icon: IconKey; image: VendorImage; summary: string; bullets: string[] }[];
  /** "Why work with us in <country>" */
  benefits: { eyebrow: string; title: string; accent: string; lead: string; items: { icon: IconKey; title: string; text: string; featured?: boolean }[] };
  /** "How we work with <vendor>": stepper on a dark band plus a closing note */
  process?: { eyebrow: string; title: string; accent: string; lead: string; steps: { icon: IconKey; title: string; text: string }[]; note: string };
  /** Featured products. `verified` stays false until name and specs are checked against the official product page. */
  featuredProducts: { eyebrow: string; title: string; accent: string; lead: string; items: { kind: string; name: string; image: VendorImage; specs: string[]; verified: boolean; topic: string }[] };
  /** Category shortcut tiles */
  shortcutTiles: { eyebrow: string; title: string; accent: string; items: { icon: IconKey; image?: VendorImage; title: string; desc: string; topic: string }[] };
  /** Closing call to action */
  cta: { tag: string; title: string };
};

/** Contact link for a quote or expert request; the topic pre-fills the enquiry form. EDIT HERE if the client has an online shop. */
export function quoteHref(locale: string, topic: string): string {
  return `/${locale}/contact?topic=${encodeURIComponent(topic)}`;
}

export type Vendor = {
  slug: string;
  category: CategorySlug;
  /** Name exactly as in the menu */
  name: string;
  logo: string;
  logoAlt: string;
  /** Combo tiles on the partners page show a caption under the logo */
  caption?: string;
  /** Hero: "<name>" + accent line */
  accent: string;
  intro: string;
  /** Pillar card text + service list */
  overview: string;
  items: Item[];
  /** Short line under the name in the vendor hero (Infrastructure vendors) */
  tagline?: string;
  /** Pill labels in the capability strip (Infrastructure vendors) */
  capabilities?: string[];
  /** Colour tokens (Infrastructure vendors) */
  theme?: VendorTheme;
  /**
   * How the logo is shown on the dark vendor hero (Infrastructure vendors):
   * "original" = the file's own colours (contrast >= 3:1 against the hero),
   * "white" = a monochrome white version (CSS filter), for dark or low-contrast logos.
   * TODO(assets): an official light-on-dark logo file would be better than the filter for any vendor set to "white".
   */
  logoTreatment?: "original" | "white";
  /**
   * Optional light-on-dark logo file used on the vendor hero instead of `logo`.
   * Used when a monochrome filter would lose the brand colours (HPE / Aruba keeps its orange).
   * aruba-on-dark-hd.png is the supplied high-resolution HPE / Aruba logo with the black parts recoloured white (Aruba orange untouched).
   */
  logoDark?: string;
  /** "Why we recommend it" points (Infrastructure vendors) */
  why?: { title: string; desc: string }[];
  /** One vendor-specific line for the "How we work with <vendor>" section (Infrastructure vendors) */
  approach?: string;
  /** Rich below-the-hero content (Dell pilot) */
  detail?: VendorDetail;
};

const CATEGORY_LIST: Category[] = [
  {
    slug: "infrastructure",
    name: "Infrastructure & Hardware",
    variant: "light",
    image: {
      src: "/assets/images/pillar-hardware-infrastructure.jpg",
      alt: "Illustration of a nationwide 5G network of towers and infrastructure connecting a smart city, representing OVEEQ's hardware and infrastructure services",
    },
    hero: {
      title: "Infrastructure & hardware,",
      accent: "built to perform.",
      sub: "Servers, storage, networking, application delivery and data centre infrastructure from the platforms we know best, specified for real-world Saudi workloads.",
    },
    landscape: {
      eyebrow: "Infrastructure & Hardware",
      title: "Ten platforms.",
      accent: "One independent view.",
      body: "The infrastructure brands we build our hardware practice around. Select a vendor to see how we work with it.",
    },
    pillar: {
      title: "The physical foundation of",
      accent: "performance.",
      desc: "The right hardware is the foundation your entire operation runs on. We source, specify, and supply infrastructure built to perform under real-world conditions, not just benchmarks.",
      items: [
        {
          icon: "servers-storage",
          name: "Servers & Storage",
          desc: "Rack, tower and hyper-converged servers with primary, backup and archive storage sized to your workloads.",
        },
        {
          icon: "networking",
          name: "Networking",
          desc: "Campus and data centre switching, wireless, routing and SD-WAN, designed for performance and visibility.",
        },
        {
          icon: "security-appliances",
          name: "Application Delivery",
          desc: "Load balancing, application delivery controllers and web application protection for critical services.",
        },
        {
          icon: "power-dc",
          name: "Power & Data Centre",
          desc: "UPS, power distribution, racks, cooling and structured cabling that keep everything running.",
        },
      ],
    },
    process: {
      eyebrow: "Deployment & Support",
      title: "From specification",
      accent: "to steady state.",
      body: "Every infrastructure project follows the same disciplined path, whichever brand fits best.",
      steps: [
        {
          icon: "step-discover",
          name: "Assess",
          desc: "We review your current environment, workloads, growth plans and constraints before recommending anything.",
        },
        {
          icon: "step-design",
          name: "Specify",
          desc: "We size and specify the right platform, compare options across brands, and document the design.",
        },
        {
          icon: "step-deploy",
          name: "Deploy",
          desc: "Installation, configuration, migration and testing, with minimal disruption and full documentation.",
        },
        {
          icon: "step-support",
          name: "Support",
          desc: "Monitoring, firmware and lifecycle management, and a local team that answers when you call.",
        },
      ],
    },
    seo: {
      title: "Infrastructure & Hardware Technologies | OVEEQ Saudi Arabia",
      description:
        "Servers, storage, networking, application delivery and data centre infrastructure from Dell, Cisco, HPE Aruba, F5 and more, specified and deployed by OVEEQ in Saudi Arabia.",
    },
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    variant: "navy",
    image: {
      src: "/assets/images/it-security.jpg",
      alt: "IT security professional typing on a laptop with a digital padlock overlay, representing cybersecurity protection",
    },
    hero: {
      title: "Cybersecurity,",
      accent: "prioritised by impact.",
      sub: "Network, endpoint, identity and email security from leading platforms, selected and deployed in line with Saudi NCA requirements.",
    },
    landscape: {
      eyebrow: "Cybersecurity",
      title: "Ten platforms.",
      accent: "Zero vendor bias.",
      body: "The security brands we build our cybersecurity practice around. Select a vendor to see how we work with it.",
    },
    pillar: {
      title: "Security that fits",
      accent: "your real risk.",
      desc: "We start from your risks and compliance obligations, then choose the controls that address them, rather than selling a fixed product stack.",
      items: [
        {
          icon: "security-appliances",
          name: "Network Security",
          desc: "Next-generation firewalls, secure SD-WAN, intrusion prevention and network detection and response.",
        },
        {
          icon: "cyber-software",
          name: "Endpoint & Email Protection",
          desc: "Endpoint detection and response, anti-malware and email security across users and servers.",
        },
        {
          icon: "cyber-consulting",
          name: "Identity & Privileged Access",
          desc: "Privileged access management and identity controls that limit what attackers can reach.",
        },
        {
          icon: "security-ops",
          name: "Detection & Response",
          desc: "XDR, monitoring and managed detection services that turn alerts into action.",
        },
      ],
    },
    process: {
      eyebrow: "NCA-Aligned Approach",
      title: "Compliance built in,",
      accent: "not bolted on.",
      body: "We map every security deployment to the Saudi National Cybersecurity Authority (NCA) controls that apply to you.",
      steps: [
        {
          icon: "step-discover",
          name: "Assess",
          desc: "Risk assessment and gap analysis against the NCA controls and frameworks relevant to your organisation.",
        },
        {
          icon: "step-design",
          name: "Map",
          desc: "We map each gap to the right control and technology, prioritised by actual business impact.",
        },
        {
          icon: "step-deploy",
          name: "Implement",
          desc: "Deployment, hardening and policy configuration, documented for audit and handed over to your team.",
        },
        {
          icon: "step-support",
          name: "Monitor",
          desc: "Ongoing monitoring, tuning and reporting so protection and compliance keep pace with new threats.",
        },
      ],
    },
    seo: {
      title: "Cybersecurity Technologies & NCA Compliance | OVEEQ Saudi Arabia",
      description:
        "Firewalls, endpoint, identity, email and network detection platforms from Palo Alto Networks, CrowdStrike, Fortinet, Sophos and more, deployed in line with NCA requirements by OVEEQ.",
    },
  },
  {
    slug: "software",
    name: "Software & Platforms",
    variant: "light",
    image: {
      src: "/assets/images/pillar-digital-solutions.jpg",
      alt: "A hand holding a phone with a glowing holographic message icon above a laptop, representing OVEEQ's digital solutions and connected platforms",
    },
    hero: {
      title: "Software & platforms,",
      accent: "licensed right.",
      sub: "Productivity, virtualisation, backup, open-source, creative and communications platforms, licensed correctly, migrated carefully and supported locally.",
    },
    landscape: {
      eyebrow: "Software & Platforms",
      title: "Ten platforms.",
      accent: "Chosen on merit.",
      body: "The software brands we build our platforms practice around. Select a vendor to see how we work with it.",
    },
    pillar: {
      title: "The intelligent layer that",
      accent: "runs your business.",
      desc: "Software only delivers value when it is licensed correctly, configured well and adopted by your people. We handle all three.",
      items: [
        {
          icon: "cloud-services",
          name: "Licensing & Subscriptions",
          desc: "Right-sized licensing, renewals and true-ups, so you pay for what you use and stay compliant.",
        },
        {
          icon: "cloud-migration",
          name: "Migration & Deployment",
          desc: "Planned migrations and new deployments with testing, rollback plans and minimal downtime.",
        },
        {
          icon: "disaster-recovery",
          name: "Backup & Data Protection",
          desc: "Backup, replication and recovery for servers, virtual machines and cloud workloads.",
        },
        {
          icon: "collaboration",
          name: "Communications & Collaboration",
          desc: "Voice, contact centre and meeting-room platforms that work together with your existing tools.",
        },
      ],
    },
    process: {
      eyebrow: "Licensing to Adoption",
      title: "From the right licence",
      accent: "to real adoption.",
      body: "We look after the whole software lifecycle, not just the purchase order.",
      steps: [
        {
          icon: "step-discover",
          name: "Review",
          desc: "We review what you already own, how it is used, and where licensing or platforms no longer fit.",
        },
        {
          icon: "step-design",
          name: "License",
          desc: "We recommend the right editions and subscriptions and manage procurement and renewals.",
        },
        {
          icon: "step-deploy",
          name: "Migrate",
          desc: "Deployment or migration with testing, documentation and a clear plan for cut-over.",
        },
        {
          icon: "step-support",
          name: "Support",
          desc: "Ongoing administration, updates and user support so the platform keeps delivering value.",
        },
      ],
    },
    seo: {
      title: "Software & Platform Technologies | OVEEQ Saudi Arabia",
      description:
        "Licensing, migration and support for Microsoft, VMware, Veeam, Red Hat, Adobe, Acronis and more, delivered by OVEEQ Technologies in Saudi Arabia.",
    },
  },
];

const VENDOR_LIST: Vendor[] = [
  // ---------- Infrastructure & Hardware ----------
  {
    slug: "dell",
    category: "infrastructure",
    name: "Dell",
    logo: "/assets/logos/partners/dell.svg",
    logoAlt: "Dell Technologies",
    accent: "servers, storage and end-user computing.",
    intro:
      "Dell Technologies offers one of the broadest infrastructure portfolios available: PowerEdge servers, PowerStore and PowerScale storage, data protection and a full range of business laptops and desktops.",
    overview:
      "We specify Dell platforms around your workloads and growth plans, and deploy and support them as part of a single, vendor-independent design.",
    items: [
      {
        icon: "servers-storage",
        name: "PowerEdge Servers",
        desc: "Rack, tower and modular servers for virtualisation, databases and line-of-business applications.",
      },
      {
        icon: "data-analytics",
        name: "Storage",
        desc: "PowerStore and PowerScale storage for block, file and unstructured data, sized to your capacity needs.",
      },
      {
        icon: "disaster-recovery",
        name: "Data Protection",
        desc: "Backup and recovery appliances that protect critical data and shorten recovery times.",
      },
      {
        icon: "workstations",
        name: "Laptops & Desktops",
        desc: "Business laptops, desktops and monitors, configured, imaged and deployed to your users.",
      },
    ],
  },
  {
    slug: "cisco",
    category: "infrastructure",
    name: "Cisco",
    logo: "/assets/logos/partners/cisco.svg",
    logoAlt: "Cisco",
    accent: "enterprise networking at scale.",
    intro:
      "Cisco's switching, routing, wireless and collaboration platforms run many of the world's largest enterprise networks, from campus to data centre.",
    overview:
      "We design Cisco networks for performance, resilience and visibility, then deploy, document and support them alongside the rest of your environment.",
    items: [
      {
        icon: "networking",
        name: "Campus Switching",
        desc: "Catalyst access and core switching for reliable, secure connectivity across your sites.",
      },
      {
        icon: "servers-storage",
        name: "Data Centre Networking",
        desc: "Nexus data centre switching for high-throughput, low-latency server connectivity.",
      },
      {
        icon: "cloud-services",
        name: "Wireless & Cloud-Managed",
        desc: "Enterprise Wi-Fi and Meraki cloud-managed networking for simpler multi-site operations.",
      },
      {
        icon: "communication",
        name: "Collaboration",
        desc: "Webex calling, meetings and room devices for teams that work across locations.",
      },
    ],
  },
  {
    slug: "hpe-aruba",
    category: "infrastructure",
    name: "HPE / Aruba",
    logo: "/assets/logos/partners/aruba.png",
    logoAlt: "HPE / Aruba",
    accent: "secure, intelligent edge networking.",
    intro:
      "HPE Aruba Networking provides campus switching, Wi-Fi and network access control, managed centrally with built-in analytics and security.",
    overview:
      "We use HPE Aruba to build secure, centrally managed edge networks, from site surveys and design through deployment and ongoing support.",
    items: [
      {
        icon: "networking",
        name: "CX Switching",
        desc: "Aruba CX switches for campus access, aggregation and core, with consistent operations.",
      },
      {
        icon: "cloud-services",
        name: "Wi-Fi Access Points",
        desc: "High-density wireless for offices, campuses and public spaces, with site surveys and tuning.",
      },
      {
        icon: "security-appliances",
        name: "Network Access Control",
        desc: "ClearPass policy and access control so only the right users and devices get on the network.",
      },
      {
        icon: "data-analytics",
        name: "Central Management",
        desc: "Cloud-based management, monitoring and insights across every site.",
      },
    ],
  },
  {
    slug: "synology",
    category: "infrastructure",
    name: "Synology",
    logo: "/assets/logos/partners/synology.svg",
    logoAlt: "Synology",
    accent: "practical storage and backup.",
    intro:
      "Synology makes network-attached storage systems with integrated backup, file sharing and video surveillance software, well suited to branch offices and growing businesses.",
    overview:
      "We deploy Synology where it is the most practical fit: reliable shared storage and backup without enterprise-level cost or complexity.",
    items: [
      {
        icon: "servers-storage",
        name: "NAS Storage",
        desc: "Desktop and rackmount NAS systems for file sharing and departmental storage.",
      },
      {
        icon: "disaster-recovery",
        name: "Backup",
        desc: "Built-in backup for PCs, servers, virtual machines and Microsoft 365 data.",
      },
      {
        icon: "communication",
        name: "Surveillance",
        desc: "Video management for IP cameras on the same storage platform.",
      },
      {
        icon: "managed-it",
        name: "Setup & Support",
        desc: "Sizing, RAID and snapshot design, configuration and ongoing health checks.",
      },
    ],
  },
  {
    slug: "exagrid",
    category: "infrastructure",
    name: "ExaGrid",
    logo: "/assets/logos/partners/exagrid.png",
    logoAlt: "ExaGrid",
    accent: "tiered backup storage.",
    intro:
      "ExaGrid tiered backup storage combines a fast landing zone for backups and restores with a deduplicated repository tier for cost-efficient long-term retention.",
    overview:
      "We pair ExaGrid with your existing backup software to speed up backups and restores and to strengthen recovery from ransomware.",
    items: [
      {
        icon: "servers-storage",
        name: "Tiered Backup Storage",
        desc: "A landing zone for fast backups and restores, plus a deduplicated repository for retention.",
      },
      {
        icon: "security-appliances",
        name: "Ransomware Recovery",
        desc: "A non-network-facing repository tier with delayed deletes to protect backup data.",
      },
      {
        icon: "system-integration",
        name: "Backup Software Integration",
        desc: "Works with leading backup applications such as Veeam, Commvault and Veritas.",
      },
      {
        icon: "data-analytics",
        name: "Scale-Out Growth",
        desc: "Add appliances as data grows, without forklift upgrades.",
      },
    ],
  },
  {
    slug: "kemp",
    category: "infrastructure",
    name: "KEMP",
    logo: "/assets/logos/partners/kemp.png",
    logoAlt: "KEMP Technologies",
    accent: "load balancing made simple.",
    intro:
      "Kemp LoadMaster load balancers deliver application availability, traffic management and web application protection, as hardware, virtual or cloud instances.",
    overview:
      "We use Kemp LoadMaster to keep business applications available and fast, from single-site deployments to multi-site setups.",
    items: [
      {
        icon: "networking",
        name: "Load Balancing",
        desc: "Layer 4 and layer 7 load balancing for web, Microsoft and business applications.",
      },
      {
        icon: "security-appliances",
        name: "Web Application Firewall",
        desc: "Protection for published applications against common web attacks.",
      },
      {
        icon: "cloud-services",
        name: "Global Server Load Balancing",
        desc: "Traffic distribution and failover across sites and clouds.",
      },
      {
        icon: "it-deployment",
        name: "Deployment Options",
        desc: "Hardware, virtual and cloud instances to match your environment.",
      },
    ],
  },
  {
    slug: "radware",
    category: "infrastructure",
    name: "Radware",
    logo: "/assets/logos/partners/radware.png",
    logoAlt: "Radware",
    accent: "availability and DDoS protection.",
    intro:
      "Radware provides application delivery controllers and DDoS mitigation that keep applications available and protected under attack.",
    overview:
      "We deploy Radware to keep high-traffic and public-facing services online, with application delivery and attack mitigation designed together.",
    items: [
      {
        icon: "networking",
        name: "Application Delivery",
        desc: "Alteon application delivery controllers for load balancing and acceleration.",
      },
      {
        icon: "security-appliances",
        name: "DDoS Protection",
        desc: "On-premise and hybrid DDoS mitigation for networks and applications.",
      },
      {
        icon: "cyber-software",
        name: "Web Application Security",
        desc: "Protection for web applications and APIs against bots and exploits.",
      },
      {
        icon: "security-ops",
        name: "Monitoring",
        desc: "Visibility into traffic and attacks, with tuning as your services evolve.",
      },
    ],
  },
  {
    slug: "f5",
    category: "infrastructure",
    name: "F5",
    logo: "/assets/logos/partners/f5.svg",
    logoAlt: "F5 Networks",
    caption: "F5",
    accent: "application delivery and security.",
    intro: "F5 BIG-IP and NGINX platforms deliver, secure and optimise applications across data centres and clouds.",
    overview:
      "We use F5 for demanding application delivery requirements, designing traffic management and application security together.",
    items: [
      {
        icon: "networking",
        name: "BIG-IP Traffic Management",
        desc: "Advanced load balancing and traffic management for critical applications.",
      },
      {
        icon: "security-appliances",
        name: "Application Security",
        desc: "Web application firewall and API protection for published services.",
      },
      {
        icon: "cloud-services",
        name: "NGINX",
        desc: "Lightweight application delivery for modern and containerised applications.",
      },
      {
        icon: "system-integration",
        name: "Multi-Cloud Delivery",
        desc: "Consistent application services across on-premise and cloud environments.",
      },
    ],
  },
  {
    slug: "schneider-electric",
    category: "infrastructure",
    name: "Schneider Electric",
    logo: "/assets/logos/partners/schneiderelectric.svg",
    logoAlt: "APC / Schneider Electric",
    caption: "Schneider Electric",
    accent: "power and data centre infrastructure.",
    intro:
      "Schneider Electric, including the APC brand, provides UPS systems, power distribution, racks and cooling for server rooms and data centres.",
    overview:
      "We design Schneider Electric power and rack infrastructure so your IT stays up through outages, with capacity for growth.",
    items: [
      {
        icon: "power-dc",
        name: "UPS Systems",
        desc: "APC Smart-UPS and larger three-phase UPS systems sized to your load and runtime needs.",
      },
      {
        icon: "servers-storage",
        name: "Racks & Power Distribution",
        desc: "NetShelter racks, rack PDUs and accessories for tidy, well-powered installations.",
      },
      {
        icon: "data-analytics",
        name: "Monitoring",
        desc: "EcoStruxure IT monitoring of power, temperature and capacity.",
      },
      { icon: "managed-it", name: "Maintenance", desc: "Battery health checks, replacements and planned maintenance." },
    ],
  },
  {
    slug: "panduit",
    category: "infrastructure",
    name: "Panduit",
    logo: "/assets/logos/partners/panduit.png",
    logoAlt: "Panduit",
    accent: "structured cabling and pathways.",
    intro:
      "Panduit provides copper and fibre structured cabling, cable management, pathways and cabinets for buildings and data centres.",
    overview:
      "We design and install Panduit cabling infrastructure that is tidy, documented and ready for future bandwidth.",
    items: [
      {
        icon: "networking",
        name: "Copper & Fibre Cabling",
        desc: "Structured cabling systems for offices, campuses and data centres.",
      },
      {
        icon: "servers-storage",
        name: "Cabinets & Cable Management",
        desc: "Cabinets, patching and cable management that keep installations serviceable.",
      },
      { icon: "power-dc", name: "Pathways", desc: "Overhead and underfloor pathways that route and protect cabling." },
      {
        icon: "it-deployment",
        name: "Installation & Testing",
        desc: "Professional installation, labelling, certification testing and documentation.",
      },
    ],
  },

  // ---------- Cybersecurity ----------
  {
    slug: "palo-alto-networks",
    category: "cybersecurity",
    name: "Palo Alto Networks",
    logo: "/assets/logos/partners/paloaltonetworks.svg",
    logoAlt: "Palo Alto Networks",
    caption: "Palo Alto Networks",
    accent: "network, cloud and SOC security.",
    intro:
      "Palo Alto Networks offers next-generation firewalls, secure access service edge (SASE), cloud security and security operations platforms.",
    overview:
      "We design and deploy Palo Alto Networks controls around your risks and NCA obligations, and keep policies tuned as your business changes.",
    items: [
      {
        icon: "security-appliances",
        name: "Next-Generation Firewalls",
        desc: "Strata firewalls with application-aware policy, threat prevention and URL filtering.",
      },
      {
        icon: "cloud-services",
        name: "SASE",
        desc: "Prisma Access secure remote access and branch connectivity delivered from the cloud.",
      },
      {
        icon: "cyber-software",
        name: "Cloud Security",
        desc: "Cloud posture management and workload protection for public cloud environments.",
      },
      {
        icon: "security-ops",
        name: "Security Operations",
        desc: "Cortex XDR detection and response across endpoints, network and cloud.",
      },
    ],
  },
  {
    slug: "crowdstrike",
    category: "cybersecurity",
    name: "CrowdStrike",
    logo: "/assets/logos/partners/crowdstrike.png",
    logoAlt: "CrowdStrike",
    accent: "cloud-native endpoint protection.",
    intro:
      "The CrowdStrike Falcon platform provides endpoint detection and response, identity protection and managed threat hunting through a single lightweight agent.",
    overview:
      "We deploy CrowdStrike Falcon to protect endpoints and servers, with policies, response playbooks and reporting aligned to your requirements.",
    items: [
      {
        icon: "cyber-software",
        name: "Endpoint Detection & Response",
        desc: "Falcon endpoint protection that detects and stops attacks in real time.",
      },
      {
        icon: "cyber-consulting",
        name: "Identity Protection",
        desc: "Detection of identity-based attacks against Active Directory and cloud identities.",
      },
      {
        icon: "security-ops",
        name: "Managed Detection",
        desc: "Managed threat hunting and response options for round-the-clock coverage.",
      },
      {
        icon: "it-deployment",
        name: "Rollout & Tuning",
        desc: "Agent deployment, policy design and tuning with minimal user impact.",
      },
    ],
  },
  {
    slug: "fortinet",
    category: "cybersecurity",
    name: "Fortinet",
    logo: "/assets/logos/partners/fortinet.svg",
    logoAlt: "Fortinet",
    caption: "Fortinet",
    accent: "converged networking and security.",
    intro:
      "Fortinet's FortiGate firewalls and Security Fabric combine network security, secure SD-WAN and centralised management and analytics.",
    overview:
      "We use Fortinet to secure and connect sites cost-effectively, with consistent policy and visibility across the whole network.",
    items: [
      {
        icon: "security-appliances",
        name: "FortiGate Firewalls",
        desc: "Next-generation firewalls with intrusion prevention, web filtering and VPN.",
      },
      {
        icon: "networking",
        name: "Secure SD-WAN",
        desc: "Built-in SD-WAN to connect branches securely and efficiently.",
      },
      {
        icon: "data-analytics",
        name: "Central Management & Analytics",
        desc: "FortiManager and FortiAnalyzer for policy, logging and reporting.",
      },
      {
        icon: "cyber-software",
        name: "Security Fabric",
        desc: "Integrated switching, wireless and endpoint security under one policy.",
      },
    ],
  },
  {
    slug: "sophos",
    category: "cybersecurity",
    name: "Sophos",
    logo: "/assets/logos/partners/sophos.png",
    logoAlt: "Sophos",
    accent: "protection with managed response.",
    intro:
      "Sophos combines endpoint protection, firewalls and managed detection and response, managed from a single cloud console.",
    overview:
      "We deploy Sophos where an integrated, centrally managed security stack is the right fit, especially for lean IT teams.",
    items: [
      {
        icon: "cyber-software",
        name: "Endpoint Protection",
        desc: "Intercept X anti-ransomware and exploit protection with EDR and XDR.",
      },
      {
        icon: "security-appliances",
        name: "Sophos Firewall",
        desc: "Next-generation firewall with synchronised security between network and endpoint.",
      },
      {
        icon: "security-ops",
        name: "Managed Detection & Response",
        desc: "Round-the-clock threat monitoring and response by Sophos analysts.",
      },
      {
        icon: "cloud-services",
        name: "Central Management",
        desc: "One cloud console for policies, alerts and reporting.",
      },
    ],
  },
  {
    slug: "kaspersky",
    category: "cybersecurity",
    name: "Kaspersky",
    logo: "/assets/logos/partners/kaspersky.svg",
    logoAlt: "Kaspersky",
    accent: "layered endpoint and threat protection.",
    intro: "Kaspersky provides endpoint security, EDR and threat intelligence for organisations of every size.",
    overview:
      "We deploy Kaspersky endpoint and threat protection with policies, central management and reporting tailored to your environment.",
    items: [
      {
        icon: "cyber-software",
        name: "Endpoint Security",
        desc: "Anti-malware, application and device control for workstations and servers.",
      },
      {
        icon: "security-ops",
        name: "EDR",
        desc: "Endpoint detection and response for investigating and containing threats.",
      },
      {
        icon: "data-analytics",
        name: "Threat Intelligence",
        desc: "Threat data and analysis that inform detection and response.",
      },
      {
        icon: "managed-it",
        name: "Central Administration",
        desc: "Centralised policy management, updates and reporting.",
      },
    ],
  },
  {
    slug: "trend-micro",
    category: "cybersecurity",
    name: "Trend Micro",
    logo: "/assets/logos/partners/trendmicro.svg",
    logoAlt: "Trend Micro",
    caption: "Trend Micro",
    accent: "security across endpoint, email and cloud.",
    intro:
      "Trend Micro's Vision One platform brings together endpoint, server, email, network and cloud security with XDR.",
    overview:
      "We use Trend Micro to protect hybrid environments, from user devices to servers and cloud workloads, with unified detection and response.",
    items: [
      {
        icon: "cyber-software",
        name: "Endpoint & Server Protection",
        desc: "Protection for workstations, physical servers and virtual machines.",
      },
      {
        icon: "security-ops",
        name: "XDR",
        desc: "Vision One detection and response correlated across security layers.",
      },
      {
        icon: "communication",
        name: "Email Security",
        desc: "Protection against phishing, business email compromise and malware.",
      },
      {
        icon: "cloud-services",
        name: "Cloud Security",
        desc: "Workload and container protection for cloud environments.",
      },
    ],
  },
  {
    slug: "beyondtrust",
    category: "cybersecurity",
    name: "BeyondTrust",
    logo: "/assets/logos/partners/beyondtrust.png",
    logoAlt: "BeyondTrust",
    accent: "privileged access management.",
    intro:
      "BeyondTrust provides privileged access management: password vaulting, secure remote access and endpoint privilege management.",
    overview:
      "We implement BeyondTrust to control and audit privileged accounts, a key requirement in most security frameworks, including the NCA controls.",
    items: [
      {
        icon: "cyber-consulting",
        name: "Password Safe",
        desc: "Vaulting, rotation and session monitoring for privileged credentials.",
      },
      {
        icon: "networking",
        name: "Privileged Remote Access",
        desc: "Secure, audited remote access for administrators and third-party vendors.",
      },
      {
        icon: "workstations",
        name: "Endpoint Privilege Management",
        desc: "Remove local admin rights without stopping people from working.",
      },
      {
        icon: "data-analytics",
        name: "Audit & Reporting",
        desc: "Session recording and reports that support compliance evidence.",
      },
    ],
  },
  {
    slug: "barracuda",
    category: "cybersecurity",
    name: "Barracuda",
    logo: "/assets/logos/partners/barracuda.png",
    logoAlt: "Barracuda",
    accent: "email, network and data protection.",
    intro:
      "Barracuda provides email protection, firewalls, web application security and backup for businesses of all sizes.",
    overview: "We deploy Barracuda for straightforward, effective protection of email, network edges and data.",
    items: [
      {
        icon: "communication",
        name: "Email Protection",
        desc: "Defence against phishing, impersonation and malware, with archiving options.",
      },
      {
        icon: "security-appliances",
        name: "CloudGen Firewall",
        desc: "Network firewalls and secure SD-WAN for distributed sites.",
      },
      {
        icon: "cyber-software",
        name: "Web Application Firewall",
        desc: "Protection for public-facing web applications and APIs.",
      },
      { icon: "disaster-recovery", name: "Backup", desc: "Backup and recovery for on-premise and Microsoft 365 data." },
    ],
  },
  {
    slug: "linkshadow",
    category: "cybersecurity",
    name: "LinkShadow",
    logo: "/assets/logos/partners/linkshadow.png",
    logoAlt: "LinkShadow",
    accent: "network detection and response.",
    intro:
      "LinkShadow is a network detection and response (NDR) platform that uses behavioural analytics to find threats moving inside your network.",
    overview:
      "We deploy LinkShadow to add network-level visibility and threat detection alongside your existing security controls.",
    items: [
      {
        icon: "security-ops",
        name: "Network Detection & Response",
        desc: "Detection of suspicious behaviour and lateral movement across network traffic.",
      },
      {
        icon: "data-analytics",
        name: "Behavioural Analytics",
        desc: "Machine-learning baselines that highlight anomalies rather than known signatures only.",
      },
      {
        icon: "cyber-consulting",
        name: "Identity Intelligence",
        desc: "Correlation of network activity with users and devices.",
      },
      {
        icon: "cyber-software",
        name: "Threat Hunting",
        desc: "Tools for analysts to investigate and hunt across historical traffic.",
      },
    ],
  },
  {
    slug: "gfi-software",
    category: "cybersecurity",
    name: "GFI Software",
    logo: "/assets/logos/partners/gfisoftware.png",
    logoAlt: "GFI Software",
    accent: "practical security for growing businesses.",
    intro:
      "GFI Software offers network security and email tools such as the KerioControl firewall, LanGuard patch management and MailEssentials email security.",
    overview:
      "We use GFI tools where a simple, cost-effective approach to network, patch and email security is the right fit.",
    items: [
      {
        icon: "security-appliances",
        name: "KerioControl",
        desc: "Unified threat management firewall with intrusion prevention and content filtering.",
      },
      {
        icon: "managed-it",
        name: "LanGuard",
        desc: "Patch management and vulnerability scanning across your network.",
      },
      {
        icon: "communication",
        name: "MailEssentials",
        desc: "Anti-spam and anti-malware protection for email servers.",
      },
      { icon: "it-deployment", name: "Setup & Support", desc: "Deployment, configuration and ongoing administration." },
    ],
  },

  // ---------- Software & Platforms ----------
  {
    slug: "microsoft",
    category: "software",
    name: "Microsoft",
    logo: "/assets/logos/partners/microsoft.svg",
    logoAlt: "Microsoft",
    accent: "productivity, cloud and identity.",
    intro:
      "Microsoft 365, Azure and Microsoft's server and identity platforms underpin how most organisations work, collaborate and run applications.",
    overview:
      "We help you license Microsoft correctly, migrate to Microsoft 365 and Azure carefully, and manage devices and identities securely.",
    items: [
      {
        icon: "collaboration",
        name: "Microsoft 365",
        desc: "Email, Teams, SharePoint and Office apps, with tenant setup, migration and governance.",
      },
      {
        icon: "cloud-services",
        name: "Azure",
        desc: "Cloud infrastructure and services, designed for cost, security and resilience.",
      },
      {
        icon: "cyber-consulting",
        name: "Identity & Devices",
        desc: "Entra ID and Intune for secure sign-in and managed devices.",
      },
      {
        icon: "servers-storage",
        name: "Server Licensing",
        desc: "Windows Server and SQL Server licensing for on-premise and hybrid environments.",
      },
    ],
  },
  {
    slug: "vmware",
    category: "software",
    name: "VMware",
    logo: "/assets/logos/partners/vmware.svg",
    logoAlt: "VMware / Broadcom",
    accent: "virtualisation and private cloud.",
    intro:
      "VMware by Broadcom provides vSphere virtualisation and VMware Cloud Foundation for private and hybrid cloud, now sold as subscriptions.",
    overview:
      "We help you through VMware's move to subscription licensing, and design, upgrade and support your virtual infrastructure.",
    items: [
      {
        icon: "servers-storage",
        name: "vSphere",
        desc: "Server virtualisation for consolidating workloads on fewer, better-used hosts.",
      },
      {
        icon: "cloud-services",
        name: "VMware Cloud Foundation",
        desc: "A full private-cloud stack of compute, storage, networking and management.",
      },
      {
        icon: "cloud-migration",
        name: "Licensing Transition",
        desc: "Guidance on Broadcom subscription licensing and right-sizing what you need.",
      },
      {
        icon: "it-deployment",
        name: "Upgrades & Migrations",
        desc: "Planned upgrades and workload migrations with minimal downtime.",
      },
    ],
  },
  {
    slug: "veeam",
    category: "software",
    name: "Veeam",
    logo: "/assets/logos/partners/veeam.svg",
    logoAlt: "Veeam",
    accent: "backup and recovery.",
    intro: "Veeam provides backup, replication and recovery for virtual, physical, cloud and Microsoft 365 workloads.",
    overview:
      "We design Veeam backup strategies around your recovery objectives, including immutable copies for ransomware resilience.",
    items: [
      {
        icon: "disaster-recovery",
        name: "Backup & Replication",
        desc: "Image-based backup and replication for VMware, Hyper-V and physical servers.",
      },
      {
        icon: "collaboration",
        name: "Microsoft 365 Backup",
        desc: "Backup of Exchange, SharePoint, OneDrive and Teams data.",
      },
      {
        icon: "security-appliances",
        name: "Ransomware Resilience",
        desc: "Immutable backups and recovery testing so you can restore with confidence.",
      },
      {
        icon: "cloud-services",
        name: "Cloud Workloads",
        desc: "Protection for workloads running in public cloud platforms.",
      },
    ],
  },
  {
    slug: "red-hat",
    category: "software",
    name: "Red Hat",
    logo: "/assets/logos/partners/redhat.svg",
    logoAlt: "Red Hat",
    accent: "enterprise open source.",
    intro:
      "Red Hat provides Red Hat Enterprise Linux, the OpenShift container platform and Ansible automation, with enterprise support.",
    overview:
      "We deploy and support Red Hat platforms for organisations that want open-source flexibility with enterprise-grade stability.",
    items: [
      {
        icon: "servers-storage",
        name: "Red Hat Enterprise Linux",
        desc: "A stable, supported Linux platform for servers and applications.",
      },
      {
        icon: "cloud-services",
        name: "OpenShift",
        desc: "A container platform for building and running modern applications.",
      },
      {
        icon: "system-integration",
        name: "Ansible Automation",
        desc: "Automation for configuration, provisioning and repetitive operations.",
      },
      {
        icon: "managed-it",
        name: "Subscriptions & Support",
        desc: "Subscription management, patching and lifecycle planning.",
      },
    ],
  },
  {
    slug: "adobe",
    category: "software",
    name: "Adobe",
    logo: "/assets/logos/partners/adobe.svg",
    logoAlt: "Adobe",
    accent: "creative and document workflows.",
    intro:
      "Adobe Creative Cloud and Adobe Acrobat power creative production and digital document workflows across organisations.",
    overview:
      "We license and deploy Adobe applications for teams, with central administration and the right plan for each user.",
    items: [
      {
        icon: "data-analytics",
        name: "Creative Cloud",
        desc: "Photoshop, Illustrator, InDesign and more for design and marketing teams.",
      },
      { icon: "collaboration", name: "Acrobat", desc: "PDF creation, editing and collaboration for every department." },
      {
        icon: "system-integration",
        name: "E-Signatures",
        desc: "Adobe Acrobat Sign for faster, trackable signing workflows.",
      },
      {
        icon: "cloud-services",
        name: "Licensing & Admin",
        desc: "Team and enterprise plans, user assignment and renewals.",
      },
    ],
  },
  {
    slug: "acronis",
    category: "software",
    name: "Acronis",
    logo: "/assets/logos/partners/acronis.png",
    logoAlt: "Acronis",
    accent: "integrated cyber protection.",
    intro: "Acronis Cyber Protect combines backup, disaster recovery and anti-malware in a single agent and console.",
    overview:
      "We deploy Acronis where integrated backup and security from one platform simplifies protection for your endpoints and servers.",
    items: [
      {
        icon: "disaster-recovery",
        name: "Backup & Recovery",
        desc: "Backup for workstations, servers, virtual machines and Microsoft 365.",
      },
      { icon: "cyber-software", name: "Anti-Malware", desc: "Integrated protection against malware and ransomware." },
      {
        icon: "cloud-migration",
        name: "Disaster Recovery",
        desc: "Failover to cloud or secondary sites when systems go down.",
      },
      {
        icon: "managed-it",
        name: "Central Management",
        desc: "One console for protection status, policies and reporting.",
      },
    ],
  },
  {
    slug: "avaya",
    category: "software",
    name: "Avaya",
    logo: "/assets/logos/partners/avaya.png",
    logoAlt: "Avaya",
    accent: "communications and contact centres.",
    intro:
      "Avaya provides unified communications and contact centre platforms used by enterprises and government organisations.",
    overview:
      "We implement, extend and support Avaya communications so calls, contact centre and collaboration keep working together.",
    items: [
      {
        icon: "communication",
        name: "Unified Communications",
        desc: "IP telephony, voicemail and mobility for your organisation.",
      },
      { icon: "collaboration", name: "Contact Centre", desc: "Contact centre routing, agent tools and reporting." },
      {
        icon: "system-integration",
        name: "Integration",
        desc: "Integration with CRM, directories and existing systems.",
      },
      { icon: "managed-it", name: "Support & Upgrades", desc: "Maintenance, upgrades and migration planning." },
    ],
  },
  {
    slug: "ribbon",
    category: "software",
    name: "Ribbon",
    logo: "/assets/logos/partners/ribbon.png",
    logoAlt: "Ribbon Communications",
    accent: "secure voice networking.",
    intro:
      "Ribbon Communications provides session border controllers and voice networking that secure and connect real-time communications.",
    overview:
      "We use Ribbon session border controllers to connect your phone systems and Microsoft Teams to carriers, securely and reliably.",
    items: [
      {
        icon: "security-appliances",
        name: "Session Border Controllers",
        desc: "Secure interconnection between your voice platforms and carriers.",
      },
      {
        icon: "collaboration",
        name: "Microsoft Teams Calling",
        desc: "Direct Routing to bring PSTN calling into Microsoft Teams.",
      },
      {
        icon: "communication",
        name: "Voice Networking",
        desc: "Routing and interworking across legacy and IP voice systems.",
      },
      {
        icon: "it-deployment",
        name: "Design & Deployment",
        desc: "Design, configuration and testing of voice connectivity.",
      },
    ],
  },
  {
    slug: "veritas",
    category: "software",
    name: "Veritas",
    logo: "/assets/logos/partners/veritas.svg",
    logoAlt: "Veritas",
    accent: "enterprise data protection.",
    intro:
      "NetBackup and Backup Exec, the data protection platforms long known under the Veritas name, protect enterprise data across physical, virtual and cloud environments.",
    overview:
      "We design, upgrade and support Veritas backup environments, and plan any change to your data protection strategy carefully.",
    items: [
      {
        icon: "disaster-recovery",
        name: "NetBackup",
        desc: "Enterprise-scale backup and recovery across complex environments.",
      },
      {
        icon: "servers-storage",
        name: "Backup Exec",
        desc: "Backup and recovery for small and mid-sized environments.",
      },
      {
        icon: "security-appliances",
        name: "Ransomware Resilience",
        desc: "Immutable storage options and recovery testing.",
      },
      {
        icon: "managed-it",
        name: "Health Checks & Upgrades",
        desc: "Reviews, upgrades and ongoing support of your backup estate.",
      },
    ],
  },
  {
    slug: "logitech",
    category: "software",
    name: "Logitech",
    logo: "/assets/logos/partners/logitech.svg",
    logoAlt: "Logitech",
    accent: "meeting rooms that just work.",
    intro:
      "Logitech video conferencing systems equip meeting rooms of every size for Microsoft Teams, Zoom and other platforms.",
    overview:
      "We design and install Logitech meeting rooms so every room starts meetings with one touch and sounds good at both ends.",
    items: [
      {
        icon: "collaboration",
        name: "Video Conferencing Rooms",
        desc: "Rally and MeetUp room systems for huddle rooms to boardrooms.",
      },
      {
        icon: "communication",
        name: "Teams & Zoom Rooms",
        desc: "Room solutions designed for Microsoft Teams Rooms and Zoom Rooms.",
      },
      { icon: "workstations", name: "Personal Devices", desc: "Headsets, webcams and peripherals for hybrid workers." },
      {
        icon: "it-deployment",
        name: "Room Design & Install",
        desc: "Room assessment, installation and device management.",
      },
    ],
  },
];

export const CATEGORY_SLUGS: CategorySlug[] = ["infrastructure", "cybersecurity", "software"];
export const CATEGORIES: Record<CategorySlug, Category> = Object.fromEntries(
  CATEGORY_LIST.map((c) => [c.slug, c]),
) as Record<CategorySlug, Category>;

/**
 * Theme, tagline and capability pills for the Infrastructure vendors.
 *
 * Colour sources: Dell, Cisco, Schneider Electric, F5, ExaGrid are the fill read from the
 * logo file in public/assets/logos/partners. Aruba is the orange in its logo, but HPE is
 * green, so the page uses HPE green. Synology, KEMP, Radware and Panduit logos are black,
 * grey or navy, so their accent is the brand's public colour (Radware: the amber flecks
 * in its logo file).
 * TODO(design): confirm these four accents (and HPE green) with the client.
 * TODO(content): taglines and capability pills are draft placeholders; edit, or replace
 * with data from the Strapi API once it exists. No partner or certification claims.
 */
const INFRA_EXTRAS: Record<string, Pick<Vendor, "tagline" | "capabilities" | "theme" | "logoTreatment" | "logoDark">> = {
  dell: {
    tagline: "Servers, storage and end-user computing",
    logoTreatment: "white",
    capabilities: ["PowerEdge servers", "Storage", "Data protection", "Laptops & desktops"],
    theme: { accent: "#007db8", accentLight: "#4aa2da", accentDeep: "#001f33", glow: "#3ea2df", tint: "#eff8ff", ink: "#0f75ab", inkOnDark: "#2991cd", btnFrom: "#057fba", btnTo: "#3d9ad4", onAccent: "#04060f" },
  },
  cisco: {
    tagline: "Enterprise networking at scale",
    logoTreatment: "original",
    capabilities: ["Campus switching", "Data centre networking", "Wireless", "Collaboration"],
    theme: { accent: "#1ba0d7", accentLight: "#5ec6fa", accentDeep: "#002030", glow: "#24a5dc", tint: "#eef9ff", ink: "#0d77a1", inkOnDark: "#1ba0d7", btnFrom: "#1ba0d7", btnTo: "#4fbcf2", onAccent: "#04060f" },
  },
  "hpe-aruba": {
    tagline: "Secure, intelligent edge networking",
    logoTreatment: "original",
    logoDark: "/assets/logos/partners/aruba-on-dark-hd.png",
    capabilities: ["CX switching", "Wi-Fi access points", "Network access control", "Central management"],
    theme: { accent: "#fe8300", accentLight: "#ffc096", accentDeep: "#311400", glow: "#fe8300", tint: "#fff5ee", ink: "#ad5700", inkOnDark: "#fe8300", btnFrom: "#fe8300", btnTo: "#feb27f", onAccent: "#04060f" },
  },
  synology: {
    tagline: "Practical storage and backup",
    logoTreatment: "white",
    capabilities: ["NAS storage", "Backup", "Surveillance", "Setup & support"],
    theme: { accent: "#6386c2", accentLight: "#8aabe5", accentDeep: "#0d1c36", glow: "#7599d6", tint: "#f2f7ff", ink: "#4c6ea8", inkOnDark: "#6689c5", btnFrom: "#6386c2", btnTo: "#7fa2dd", onAccent: "#04060f" },
  },
  exagrid: {
    tagline: "Tiered backup storage",
    logoTreatment: "original",
    logoDark: "/assets/logos/partners/exagrid-on-dark.png",
    capabilities: ["Tiered backup storage", "Ransomware recovery", "Scale-out growth", "Backup software integration"],
    theme: { accent: "#3aaf4a", accentLight: "#6ed477", accentDeep: "#002504", glow: "#3fb34e", tint: "#eefbee", ink: "#058125", inkOnDark: "#3aaf4a", btnFrom: "#3aaf4a", btnTo: "#61cb6b", onAccent: "#04060f" },
  },
  kemp: {
    tagline: "Load balancing made simple",
    logoTreatment: "original",
    logoDark: "/assets/logos/partners/kemp-on-dark.png",
    capabilities: ["Load balancing", "Web application firewall", "Global server load balancing", "Flexible deployment"],
    theme: { accent: "#5ce500", accentLight: "#8ffe67", accentDeep: "#072400", glow: "#5ce500", tint: "#edfce9", ink: "#317f06", inkOnDark: "#5ce500", btnFrom: "#5ce500", btnTo: "#91ff6a", onAccent: "#04060f" },
  },
  radware: {
    tagline: "Availability and DDoS protection",
    logoTreatment: "original",
    logoDark: "/assets/logos/partners/radware-on-dark.png",
    capabilities: ["Application delivery", "DDoS protection", "Web application security", "Monitoring"],
    theme: { accent: "#f9af3f", accentLight: "#fed7a5", accentDeep: "#2b1800", glow: "#f9af3f", tint: "#fef5ea", ink: "#966309", inkOnDark: "#f9af3f", btnFrom: "#f9af3f", btnTo: "#ffd59f", onAccent: "#04060f" },
  },
  f5: {
    tagline: "Application delivery and security",
    logoTreatment: "original",
    logoDark: "/assets/logos/partners/f5-on-dark.png",
    capabilities: ["BIG-IP traffic management", "Application security", "NGINX", "Multi-cloud delivery"],
    theme: { accent: "#e21d38", accentLight: "#fd686a", accentDeep: "#3e0007", glow: "#fe545b", tint: "#fff4f3", ink: "#db0d32", inkOnDark: "#fa3d4b", btnFrom: "#e8263d", btnTo: "#fd5d61", onAccent: "#04060f" },
  },
  "schneider-electric": {
    tagline: "Power and data centre infrastructure",
    logoTreatment: "original",
    capabilities: ["UPS systems", "Racks & power distribution", "Monitoring"],
    theme: { accent: "#3dcd58", accentLight: "#78f387", accentDeep: "#002505", glow: "#3dcd58", tint: "#edfced", ink: "#0a812b", inkOnDark: "#3dcd58", btnFrom: "#3dcd58", btnTo: "#69ea7a", onAccent: "#04060f" },
  },
  panduit: {
    tagline: "Structured cabling and pathways",
    logoTreatment: "original",
    logoDark: "/assets/logos/partners/panduit-on-dark.png",
    capabilities: ["Copper & fibre cabling", "Cabinets & cable management", "Installation & testing"],
    theme: { accent: "#6386c2", accentLight: "#8aabe5", accentDeep: "#0d1c36", glow: "#7599d6", tint: "#f2f7ff", ink: "#4c6ea8", inkOnDark: "#6689c5", btnFrom: "#6386c2", btnTo: "#7fa2dd", onAccent: "#04060f" },
  },
};

/**
 * Cybersecurity vendor extras, same shape as INFRA_EXTRAS. Theme colours were read from the logo as displayed
 * (SVG fills / opaque non-grey pixels); Kaspersky is shown as a white mono logo (brand green used for the theme),
 * GFI Software, LinkShadow and CrowdStrike use recoloured light-on-dark PNGs (TODO: replace with official light files;
 * the CrowdStrike source PNG is low-resolution and noisy, so the light file is a cleaned redraw of the same shapes).
 * TODO(content): taglines and capabilities are neutral summaries of the product families above; client to confirm.
 */
const CYBER_EXTRAS: Record<string, Pick<Vendor, "tagline" | "capabilities" | "theme" | "logoTreatment" | "logoDark">> = {
  "palo-alto-networks": {
    tagline: "Firewalls, SASE and security operations",
    logoTreatment: "original",
    capabilities: ["Next-Generation Firewalls", "SASE", "Cloud Security", "Security Operations"],
    theme: { accent: "#f04e23", accentLight: "#fd9176", accentDeep: "#24100b", glow: "#f55329", tint: "#fff4f1", ink: "#cb390d", inkOnDark: "#f04e23", btnFrom: "#f04e23", btnTo: "#fd8061", onAccent: "#04060f", glowStrength: 11 },
  },
  crowdstrike: {
    tagline: "Endpoint and identity protection",
    logoTreatment: "original",
    logoDark: "/assets/logos/partners/crowdstrike-on-dark.png",
    capabilities: ["Endpoint Detection & Response", "Identity Protection", "Managed Detection", "Rollout & Tuning"],
    theme: { accent: "#ee1212", accentLight: "#fe7363", accentDeep: "#240f0d", glow: "#fd4639", tint: "#fff4f2", ink: "#dd0309", inkOnDark: "#fd3b30", btnFrom: "#bc0206", btnTo: "#e61f1a", onAccent: "#ffffff", glowStrength: 11 },
  },
  fortinet: {
    tagline: "Network security and secure SD-WAN",
    logoTreatment: "original",
    capabilities: ["FortiGate Firewalls", "Secure SD-WAN", "Central Management & Analytics", "Security Fabric"],
    theme: { accent: "#ee3124", accentLight: "#fc7f6e", accentDeep: "#240f0d", glow: "#fe4434", tint: "#fff4f2", ink: "#da1008", inkOnDark: "#f93e2f", btnFrom: "#bb1009", btnTo: "#e03023", onAccent: "#ffffff", glowStrength: 11 },
  },
  sophos: {
    tagline: "Endpoint, firewall and managed detection",
    logoTreatment: "original",
    capabilities: ["Endpoint Protection", "Sophos Firewall", "Managed Detection & Response", "Central Management"],
    theme: { accent: "#0274ba", accentLight: "#4799dc", accentDeep: "#001c34", glow: "#3c99e1", tint: "#f0f8ff", ink: "#0e73b5", inkOnDark: "#2e8dd4", btnFrom: "#157cc2", btnTo: "#4298dc", onAccent: "#04060f", glowStrength: 18 },
  },
  kaspersky: {
    tagline: "Endpoint security and threat intelligence",
    logoTreatment: "white",
    capabilities: ["Endpoint Security", "EDR", "Threat Intelligence", "Central Administration"],
    theme: { accent: "#006d5c", accentLight: "#42907f", accentDeep: "#00211a", glow: "#4ea491", tint: "#f0f9f6", ink: "#006d5c", inkOnDark: "#409784", btnFrom: "#036858", btnTo: "#2f8271", onAccent: "#ffffff", glowStrength: 18 },
  },
  "trend-micro": {
    tagline: "Endpoint, XDR and email security",
    logoTreatment: "original",
    capabilities: ["Endpoint & Server Protection", "XDR", "Email Security", "Cloud Security"],
    theme: { accent: "#d71921", accentLight: "#fc5950", accentDeep: "#240f0d", glow: "#fb4742", tint: "#fff4f2", ink: "#d71921", inkOnDark: "#f6413d", btnFrom: "#bb0817", btnTo: "#de3331", onAccent: "#ffffff", glowStrength: 11 },
  },
  beyondtrust: {
    tagline: "Privileged access management",
    logoTreatment: "original",
    capabilities: ["Password Safe", "Privileged Remote Access", "Endpoint Privilege Management", "Audit & Reporting"],
    theme: { accent: "#ed5d2e", accentLight: "#fe9879", accentDeep: "#23100a", glow: "#ed5d2e", tint: "#fff4f1", ink: "#c53d04", inkOnDark: "#ed5d2e", btnFrom: "#ed5d2e", btnTo: "#fd8864", onAccent: "#04060f", glowStrength: 11 },
  },
  barracuda: {
    tagline: "Email, firewall and web application security",
    logoTreatment: "original",
    capabilities: ["Email Protection", "CloudGen Firewall", "Web Application Firewall", "Backup"],
    theme: { accent: "#1375ba", accentLight: "#4c9adc", accentDeep: "#001c34", glow: "#4198e0", tint: "#f0f8ff", ink: "#0d72b7", inkOnDark: "#358ed4", btnFrom: "#1f7dc2", btnTo: "#4799dc", onAccent: "#04060f", glowStrength: 18 },
  },
  linkshadow: {
    tagline: "Network detection and behavioural analytics",
    logoTreatment: "original",
    logoDark: "/assets/logos/partners/linkshadow-on-dark.png",
    capabilities: ["Network Detection & Response", "Behavioural Analytics", "Identity Intelligence", "Threat Hunting"],
    theme: { accent: "#e94c44", accentLight: "#ff887c", accentDeep: "#240f0d", glow: "#f2554c", tint: "#fff4f2", ink: "#ce302d", inkOnDark: "#ed4f47", btnFrom: "#e94c44", btnTo: "#fc786c", onAccent: "#04060f", glowStrength: 11 },
  },
  "gfi-software": {
    tagline: "Network security and email tools",
    logoTreatment: "original",
    logoDark: "/assets/logos/partners/gfisoftware-on-dark.png",
    capabilities: ["KerioControl", "LanGuard", "MailEssentials", "Setup & Support"],
    theme: { accent: "#288cd4", accentLight: "#5eb2f6", accentDeep: "#001c33", glow: "#3899e2", tint: "#f0f8ff", ink: "#0673b7", inkOnDark: "#2a8ed6", btnFrom: "#288cd4", btnTo: "#50a8ee", onAccent: "#04060f", glowStrength: 18 },
  },
};

const IMG_STORAGE: VendorImage = { src: "/vendors/dell/storage-photo.webp", alt: "Rows of server and storage racks lit in blue in a data centre aisle", width: 1200, height: 900 };
const IMG_ENDUSER: VendorImage = { src: "/vendors/dell/end-user-desk3.webp", alt: "Laptop and two monitors with a keyboard, mouse and headset on a desk", width: 1200, height: 900 };
const IMG_SERVERS: VendorImage = { src: "/vendors/dell/servers-photo.webp", alt: "Close-up of a rack-mounted Dell server with a hexagon-pattern front bezel", width: 1200, height: 900 };
const IMG_PROTECTION: VendorImage = { src: "/vendors/dell/data-protection-photo.webp", alt: "Hands typing on a laptop beside a shield and padlock graphic labelled Data Protection", width: 1200, height: 900 };
const IMG_CONVERGED: VendorImage = { src: "/vendors/dell/converged-photo.webp", alt: "Row of tall server cabinets in a clean, brightly lit data centre", width: 1200, height: 900 };
const IMG_NETWORKING: VendorImage = { src: "/vendors/dell/networking-photo.webp", alt: "Network of connected padlock icons, mostly blue with a few highlighted in red", width: 1200, height: 900 };
const IMG_LAPTOP: VendorImage = { src: "/vendors/dell/product-latitude.webp", alt: "Dell Latitude 5520 laptop, front view", width: 1000, height: 1000 };
const IMG_DESKTOP: VendorImage = { src: "/vendors/dell/product-optiplex.webp", alt: "Dell OptiPlex 7000 tower desktop", width: 1000, height: 1000 };
const IMG_MONITOR: VendorImage = { src: "/vendors/dell/product-e2220h.webp", alt: "Dell E2220H 21.5-inch monitor", width: 1000, height: 1000 };
const IMG_TILE_DESKTOPS: VendorImage = { src: "/vendors/dell/tile-desktops.webp", alt: "Dell all-in-one desktop with keyboard and mouse", width: 900, height: 600 };
const IMG_TILE_MONITORS: VendorImage = { src: "/vendors/dell/tile-monitors.webp", alt: "Dell monitor on a stand", width: 900, height: 600 };
const IMG_TILE_ACCESSORIES: VendorImage = { src: "/vendors/dell/tile-accessories.webp", alt: "Backpack, headset, keyboard, mouse and docking station", width: 900, height: 600 };

/**
 * Dell below-the-hero content. All copy is original OVEEQ wording grounded in the facts already on the Dell page.
 * TODO(client): confirm every line marked below. No partner level is claimed anywhere.
 * Category images (storage, end-user, servers, data-protection, converged, networking) are the photos supplied by the client, cropped to 4:3.
 * Product and tile images were supplied by the client (white backgrounds, small originals, so they look soft at large sizes).
 * TODO(assets): confirm the client holds the rights to all photos and swap in higher-resolution Dell images when available.
 */
const DELL_DETAIL: VendorDetail = {
  positioning: {
    eyebrow: "Dell in Saudi Arabia",
    title: "Dell, specified and supported",
    accent: "in Saudi Arabia.",
    body: "OVEEQ is based in Riyadh. We specify, deploy and support Dell platforms for Saudi organisations, as part of one vendor-independent design.", // TODO(client): confirm wording about our Dell activity
    pills: [
      { icon: "cyber-consulting", label: "Riyadh-based team" },
      { icon: "it-deployment", label: "Specify, deploy, support" },
      { icon: "system-integration", label: "Vendor independent" },
    ],
    points: [
      { icon: "data-analytics", title: "Sized to your workloads", desc: "Platforms chosen around what you run today and how you expect to grow, not around a standard bundle." },
      { icon: "managed-it", title: "One accountable team", desc: "The same Riyadh team designs, deploys and supports the platform, so you have a single point of contact." },
    ],
  },
  // EDIT HERE: partner badge. Leave `src` empty until the client confirms their Dell partner level.
  partnerBadge: { label: "" },
  categories: [
    {
      slug: "storage",
      title: "Storage",
      icon: "data-analytics",
      image: IMG_STORAGE,
      summary: "PowerStore and PowerScale storage for block, file and unstructured data, sized to the capacity and performance your applications need.",
      bullets: ["Block, file and unstructured data", "Sized to capacity and growth", "Migration planning included"], // TODO(client): confirm migration scope
    },
    {
      slug: "laptops-desktops-monitors",
      title: "Laptops, desktops and monitors",
      icon: "workstations",
      image: IMG_ENDUSER,
      summary: "Business laptops, desktops and monitors, configured and imaged to your standard and deployed to your users.",
      bullets: ["Configured and imaged to your build", "Deployment to your teams", "Fleet refresh planning"], // TODO(client): confirm imaging and deployment services
    },
    {
      slug: "servers",
      title: "Servers",
      icon: "servers-storage",
      image: IMG_SERVERS,
      summary: "PowerEdge rack, tower and modular servers for virtualisation, databases and line-of-business applications.",
      bullets: ["Rack, tower and modular options", "Built for virtualisation and databases", "Specified around your workloads"],
    },
    {
      slug: "data-protection",
      title: "Data protection",
      icon: "disaster-recovery",
      image: IMG_PROTECTION,
      summary: "Backup and recovery appliances that protect critical data and shorten the time it takes to get back to normal.",
      bullets: ["Backup and recovery appliances", "Recovery targets agreed up front", "Tested, documented restores"], // TODO(client): confirm which Dell data protection lines we supply
    },
    {
      slug: "converged-hyperconverged",
      title: "Converged and hyperconverged",
      icon: "system-integration",
      image: IMG_CONVERGED,
      summary: "Compute, storage and networking designed to work together, so capacity can be added in simple steps.", // TODO(client): confirm we supply converged and hyperconverged systems
      bullets: ["Compute and storage designed together", "Simpler scaling", "Fewer moving parts to manage"],
    },
    {
      slug: "networking-security",
      title: "Networking and security",
      icon: "networking",
      image: IMG_NETWORKING,
      summary: "Switching and security foundations that sit alongside the compute and storage layers of a Dell environment.", // TODO(client): confirm which Dell networking and security products we supply
      bullets: ["Data centre and campus switching", "Security built into the design", "Aligned with your wider network"],
    },
  ],
  benefits: {
    eyebrow: "Why OVEEQ",
    title: "Why work with us",
    accent: "in Saudi Arabia.",
    lead: "Dell technology is only part of the answer. How it is chosen, deployed and supported matters just as much.",
    items: [
      { icon: "cyber-consulting", featured: true, title: "Local market knowledge", text: "We work with Saudi organisations every day and design around how they operate." }, // TODO(client): confirm
      { icon: "it-deployment", title: "End-to-end service", text: "Specification, deployment and ongoing support from one team, so nothing falls between suppliers." },
      { icon: "managed-it", title: "A Saudi-focused approach", text: "Planning that takes account of Saudi requirements, including NCA obligations where they apply." }, // TODO(client): confirm wording on NCA
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "How we work with",
    accent: "Dell.",
    lead: "Every infrastructure project follows the same disciplined path, whichever brand fits best.",
    steps: [
      { icon: "step-discover", title: "Assess", text: "We review your current environment, workloads, growth plans and constraints before recommending anything." },
      { icon: "step-design", title: "Specify", text: "We size and specify the right platform, compare options across brands, and document the design." },
      { icon: "step-deploy", title: "Deploy", text: "Installation, configuration, migration and testing, with minimal disruption and full documentation." },
      { icon: "step-support", title: "Support", text: "Monitoring, firmware and lifecycle management, and a local team that answers when you call." },
    ],
    note: "Whatever is specified, Dell is documented, tested and handed over with the same process we apply to every platform.",
  },
  featuredProducts: {
    eyebrow: "Featured Dell products",
    title: "Examples of what we",
    accent: "supply.",
    lead: "A sample of the devices we specify. Ask us for current models and pricing.",
    // Names and specifications supplied by the client. TODO(client): check each against Dell's official product page before launch.
    items: [
      {
        kind: "Business laptop",
        name: "Dell Latitude 5520 Laptop",
        image: IMG_LAPTOP,
        specs: ["Intel Core i7-1185G7 vPro processor", "16GB (1x16GB) DDR4 non-ECC RAM", "M.2 1TB PCIe NVMe Class 40 solid state drive"],
        verified: true,
        topic: "Dell Latitude 5520 Laptop",
      },
      {
        kind: "Business desktop",
        name: "Dell OptiPlex 7000 Desktop",
        image: IMG_DESKTOP,
        specs: [
          "12th Generation Intel Core i7-12700 (12 cores, 25MB cache, 20 threads, 2.1GHz to 4.9GHz, 65W)",
          "8GB (1x8GB) DDR4 non-ECC memory",
          "3.5 inch 1TB 7200rpm hard disk drive",
        ],
        verified: true,
        topic: "Dell OptiPlex 7000 Desktop",
      },
      {
        kind: "Monitor",
        name: "Dell E2220H Monitor",
        image: IMG_MONITOR,
        specs: ["Screen type: active matrix TFT LCD", "Screen size: 21.5 in", "Brightness: 250 cd/m² (typical)"],
        verified: true,
        topic: "Dell E2220H Monitor",
      },
    ],
  },
  shortcutTiles: {
    eyebrow: "Browse by category",
    title: "Looking for something",
    accent: "specific?",
    items: [
      { icon: "workstations", image: IMG_TILE_DESKTOPS, title: "Desktops", desc: "Business desktops for offices and workstations.", topic: "Dell desktops" },
      { icon: "collaboration", image: IMG_TILE_MONITORS, title: "Monitors", desc: "Displays for desks, meeting rooms and control rooms.", topic: "Dell monitors" },
      { icon: "communication", image: IMG_TILE_ACCESSORIES, title: "Accessories", desc: "Docks, keyboards, mice and other peripherals.", topic: "Dell accessories" }, // TODO(client): confirm accessories range
    ],
  },
  cta: { tag: "Considering Dell?", title: "Talk to our Dell specialists in Saudi Arabia." },
};

const DETAIL: Record<string, VendorDetail> = { dell: DELL_DETAIL };

/**
 * TODO(content): neutral placeholder copy for "Why we recommend it" and "How we work with <vendor>".
 * It makes no partner status, certification, award or performance claim; replace with
 * vendor-specific, verified wording (or Strapi data) before launch.
 */
function placeholderCopy(name: string): Pick<Vendor, "why" | "approach"> {
  return {
    why: [
      {
        title: "Compared before recommended",
        desc: `We look at ${name} next to the alternatives that fit your workload, and tell you plainly where it is, or is not, the right choice.`,
      },
      {
        title: "Sized to your environment",
        desc: `We specify ${name} around your current estate, growth plans and budget, not around a standard bundle.`,
      },
      {
        title: "One team from design to support",
        desc: `The same OVEEQ team designs, deploys and supports the ${name} platform, so there is one point of contact.`,
      },
    ],
    approach: `Whatever is specified, ${name} is documented, tested and handed over with the same process we apply to every platform.`,
  };
}

const EXTRAS: Partial<Record<CategorySlug, typeof INFRA_EXTRAS>> = { infrastructure: INFRA_EXTRAS, cybersecurity: CYBER_EXTRAS };

export const VENDORS: Vendor[] = VENDOR_LIST.map((v) => {
  const extra = EXTRAS[v.category]?.[v.slug];
  const detail = DETAIL[v.slug];
  return extra ? { ...v, ...extra, ...placeholderCopy(v.name), ...(detail && v.category === "infrastructure" ? { detail } : {}) } : v;
});

/** A vendor with all the fields the themed vendor templates need */
export type ThemedVendor = Vendor & Required<Pick<Vendor, "tagline" | "capabilities" | "theme" | "why" | "approach" | "logoTreatment">>;

export function isThemed(v: Vendor): v is ThemedVendor {
  return Boolean(v.tagline && v.capabilities && v.theme && v.why && v.approach && v.logoTreatment);
}

export function getCategory(slug: CategorySlug): Category {
  return CATEGORIES[slug];
}

export function vendorsInCategory(slug: CategorySlug): Vendor[] {
  return VENDORS.filter((v) => v.category === slug);
}

export function getVendor(category: CategorySlug, slug: string): Vendor | undefined {
  return VENDORS.find((v) => v.category === category && v.slug === slug);
}

export function categoryPath(category: CategorySlug): string {
  return `/technology/${category}`;
}

export function vendorPath(vendor: Pick<Vendor, "category" | "slug">): string {
  return `/technology/${vendor.category}/${vendor.slug}`;
}
