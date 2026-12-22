export const SITE_URL = "https://www.oveeq.com";
export const SITE_NAME = "OVEEQ Technologies";

/** Contact details shown in the footer and the mobile menu bottom bar (one place to change them). */
export const CONTACT = {
  phoneHref: "tel:+966533316156",
  phoneLabel: "+966 53 331 6156",
  whatsappHref: "https://wa.me/966533316156",
  emailHref: "mailto:hello@oveeq.com",
  emailLabel: "hello@oveeq.com",
  /** Google Maps: directions to the office, and the map search page */
  directionsHref: "https://www.google.com/maps/dir/?api=1&destination=Adam+Ibn+Rabiah+Street%2C+Al+Malaz%2C+Riyadh%2C+Saudi+Arabia",
  /** International format, for structured data */
  phoneE164: "+966533316156",
  /** Address parts (the footer, structured data and the map links read these) */
  address: {
    building: "Office 1, Building No. 7450",
    street: "Adam Ibn Rabiah Street",
    district: "Al Malaz District",
    city: "Riyadh",
    country: "Kingdom of Saudi Arabia",
    countryCode: "SA",
  },
} as const;
