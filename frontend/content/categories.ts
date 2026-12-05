import type { Category } from "../lib/content/types";

/** The three technology categories: hero, landscape, pillar, process and SEO text. */
export const CATEGORY_LIST: Category[] = [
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
    // TODO(client): confirm "security domains" is the second hero stat you want (counted from the pillar items below).
    // TODO(client): confirm the NCA wording in the hero paragraph above ("in line with Saudi NCA requirements"); it should read "designed with NCA requirements in mind", and we make no compliance claim.
    // TODO(i18n): Arabic text for the extras below.
    extras: {
      cards: [
        { label: "Network security", value: "Firewalls & SD-WAN", live: true },
        { label: "Endpoint protection", value: "EDR & anti-malware" },
        { label: "Identity and access", value: "Privileged access" },
        { label: "Email and data protection", value: "Email security" },
      ],
      stats: { brands: "Technology brands", domains: "Security domains", third: { value: "100%", label: "Vendor independent" } },
      strip: { title: "Vendor independent by design.", text: "We are not contracted to promote any brand." },
      deliver: { eyebrow: "How we deliver", title: "Compliance built in,", accent: "not bolted on." },
      cta: { tag: "Ready to get started?", title: "Tell us about your risks and we will match the right controls to them." },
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
