// Locale routing, set up like the ERPGulf frontend (app/[locale]/..., proxy.ts).
// Content is English-only for now; /ar renders the same content right-to-left
// and is kept out of search engines until Arabic copy exists.
export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type PageKey = "home" | "about" | "services" | "partners" | "contact";

/** Stylesheet scope (styles/pages/<scope>.css): one per original page, plus the technology pages. */
export type StyleScope = PageKey | "technology";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function isRTL(locale: Locale): boolean {
  return locale === "ar";
}
