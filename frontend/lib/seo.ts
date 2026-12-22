// Generated from the original oveeq-web pages (titles, descriptions, Open Graph text).
import type { PageKey } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";

export type PageSeo = { title: string; description: string; ogTitle: string; ogDescription: string };

export const PAGE_PATHS: Record<PageKey, string> = {
  home: "",
  about: "/about",
  services: "/services",
  partners: "/partners",
  contact: "/contact",
};

export const PAGE_SEO: Record<PageKey, PageSeo> = {
  home: {
    title: "IT Systems Integrator & Cybersecurity Company in Saudi Arabia | OVEEQ Technologies",
    description:
      "OVEEQ Technologies is a vendor-independent IT systems integrator in Riyadh, Saudi Arabia, delivering network infrastructure, cybersecurity, NCA-aligned compliance, cloud migration and managed IT support to government and enterprise clients.",
    ogTitle: "IT Systems Integrator & Cybersecurity Company in Saudi Arabia | OVEEQ",
    ogDescription:
      "Vendor-independent IT infrastructure, cybersecurity and managed IT services for government and enterprise clients across Saudi Arabia.",
  },
  about: {
    title: "About OVEEQ Technologies | Vendor-Independent IT Company in Riyadh, Saudi Arabia",
    description:
      "Learn how OVEEQ Technologies became a vendor-independent IT systems integrator and cybersecurity company in Riyadh: our story, values, and commitment to Saudi businesses.",
    ogTitle: "About OVEEQ Technologies | Vendor-Independent IT Company in Saudi Arabia",
    ogDescription:
      "Our story, values, and why OVEEQ exists to give Saudi businesses an unrivaled technological advantage.",
  },
  services: {
    title: "IT Infrastructure, Cybersecurity & Cloud Services in Saudi Arabia | OVEEQ Services",
    description:
      "Hardware & infrastructure, professional services, and digital solutions from OVEEQ Technologies: networking, servers, cybersecurity consulting, NCA compliance, cloud migration and managed IT support in Saudi Arabia.",
    ogTitle: "IT Infrastructure, Cybersecurity & Cloud Services in Saudi Arabia",
    ogDescription:
      "Three pillars, one standard: hardware & infrastructure, professional services, and digital solutions built for Saudi businesses.",
  },
  partners: {
    title: "Technology Partners: Dell, Cisco, Palo Alto, Fortinet, Microsoft & More | OVEEQ Saudi Arabia",
    description:
      "OVEEQ Technologies builds its practice around 30+ leading technology brands, including Dell Technologies, Cisco, HPE/Aruba, Palo Alto Networks, CrowdStrike, Fortinet, Microsoft, and VMware, chosen on merit, with zero vendor bias.",
    ogTitle: "Technology Landscape | 30+ Brands, Zero Vendor Bias | OVEEQ",
    ogDescription:
      "The infrastructure, cybersecurity and software platforms OVEEQ builds its practice around across Saudi Arabia.",
  },
  contact: {
    title: "Contact OVEEQ Technologies | IT Systems Integrator in Riyadh, Saudi Arabia",
    description:
      `Get in touch with OVEEQ Technologies in Riyadh, Saudi Arabia. Call ${CONTACT.phoneLabel} or email ${CONTACT.emailLabel}.`,
    ogTitle: "Contact OVEEQ Technologies | Riyadh, Saudi Arabia",
    ogDescription:
      "Let's build something exceptional. No generic pitch, no pressure, just an honest conversation about your business.",
  },
};
