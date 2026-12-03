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
export const VENDORS = VENDOR_LIST;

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
