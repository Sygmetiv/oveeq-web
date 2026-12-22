// Structured data (JSON-LD) copied verbatim from each original page.
// Only page URLs were updated from /x.html to the new /en/x routes.
import type { PageKey } from "@/lib/i18n";
import { CONTACT } from "@/lib/site";

export const PAGE_JSON_LD: Record<PageKey, object[]> = {
  home: [
    {
      "@context": "https://schema.org",
      "@type": "ITSystemsIntegrator",
      "@id": "https://www.oveeq.com/#organization",
      name: "OVEEQ Technologies",
      alternateName: "OVEEQ",
      url: "https://www.oveeq.com/",
      logo: "https://www.oveeq.com/assets/logos/logo-rgb.png",
      image: "https://www.oveeq.com/assets/logos/logo-rgb.png",
      description:
        "Vendor-independent IT systems integrator and cybersecurity company based in Riyadh, Saudi Arabia, serving government, semi-government and enterprise clients Kingdom-wide.",
      telephone: CONTACT.phoneE164,
      email: CONTACT.emailLabel,
      priceRange: "$$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: `${CONTACT.address.building}, ${CONTACT.address.street}, ${CONTACT.address.district}`,
        addressLocality: CONTACT.address.city,
        addressCountry: CONTACT.address.countryCode,
      },
      areaServed: {
        "@type": "Country",
        name: "Saudi Arabia",
      },
      sameAs: ["https://www.linkedin.com/company/oveeq", "https://www.instagram.com/oveeq"],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "18:00",
      },
      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "IT Infrastructure & Hardware",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cybersecurity Consulting & NCA Compliance",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Cloud Migration",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Managed IT Support",
          },
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      url: "https://www.oveeq.com/",
      name: "OVEEQ Technologies",
      publisher: {
        "@id": "https://www.oveeq.com/#organization",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does an IT systems integrator in Saudi Arabia actually do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A systems integrator combines hardware, software, networking and security into one working solution, then supports it. OVEEQ handles discovery, design, deployment and support as one accountable team, so you're not coordinating vendors yourself.",
          },
        },
        {
          "@type": "Question",
          name: "Do you help with NCA cybersecurity compliance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We provide cybersecurity consulting, risk assessment and security architecture work aligned with Saudi National Cybersecurity Authority (NCA) requirements, prioritised by actual business impact rather than a generic checklist.",
          },
        },
        {
          "@type": "Question",
          name: "Which regions of Saudi Arabia do you serve?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We are headquartered in Riyadh with presence in the Eastern Province (Dammam), and we serve government, semi-government and corporate clients Kingdom-wide.",
          },
        },
        {
          "@type": "Question",
          name: "Why choose a vendor-independent integrator over a single-brand reseller?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A vendor-independent integrator like OVEEQ isn't incentivised to sell a specific brand. We evaluate 30+ technology brands and recommend whichever fits your budget, workload and growth plan best.",
          },
        },
      ],
    },
  ],
  about: [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      url: "https://www.oveeq.com/en/about",
      name: "About OVEEQ Technologies",
      mainEntity: {
        "@id": "https://www.oveeq.com/#organization",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.oveeq.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: "https://www.oveeq.com/en/about",
        },
      ],
    },
  ],
  services: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.oveeq.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://www.oveeq.com/en/services",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "IT Systems Integration",
      provider: {
        "@id": "https://www.oveeq.com/#organization",
      },
      areaServed: {
        "@type": "Country",
        name: "Saudi Arabia",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "OVEEQ Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Servers & Storage",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Networking Equipment",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Security Appliances",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Structured Cabling & Data Centre Infrastructure",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Cybersecurity Consulting & NCA Compliance",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Cloud Migration",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Managed IT Support",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Disaster Recovery & Business Continuity",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Security Operations / SOC-as-a-Service",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "System Integration & ERP Middleware",
            },
          },
        ],
      },
    },
  ],
  partners: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.oveeq.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Technology Landscape",
          item: "https://www.oveeq.com/en/partners",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "OVEEQ Technology Landscape",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Brand",
            name: "Dell Technologies",
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Brand",
            name: "Cisco",
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Brand",
            name: "HPE / Aruba",
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "Brand",
            name: "Palo Alto Networks",
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "Brand",
            name: "CrowdStrike",
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "Brand",
            name: "Fortinet",
          },
        },
        {
          "@type": "ListItem",
          position: 7,
          item: {
            "@type": "Brand",
            name: "Microsoft",
          },
        },
        {
          "@type": "ListItem",
          position: 8,
          item: {
            "@type": "Brand",
            name: "VMware / Broadcom",
          },
        },
        {
          "@type": "ListItem",
          position: 9,
          item: {
            "@type": "Brand",
            name: "Veeam",
          },
        },
        {
          "@type": "ListItem",
          position: 10,
          item: {
            "@type": "Brand",
            name: "Sophos",
          },
        },
      ],
    },
  ],
  contact: [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      url: "https://www.oveeq.com/en/contact",
      mainEntity: {
        "@id": "https://www.oveeq.com/#organization",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.oveeq.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact",
          item: "https://www.oveeq.com/en/contact",
        },
      ],
    },
  ],
};
