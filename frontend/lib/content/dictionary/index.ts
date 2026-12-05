import type { Locale } from "@/lib/i18n";
import { ar } from "./ar";
import { en, type Dictionary } from "./en";

export type { Dictionary };
export function getDictionary(locale: Locale): Dictionary {
  return locale === "ar" ? ar : en;
}
/** Fills `{name}` placeholders */
export function format(text: string, vars: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}
