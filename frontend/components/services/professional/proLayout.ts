/** Design only: which of the three Professional service layouts a service uses. Not part of the content or its validators; an unlisted slug uses "A". */
export type ProLayout = "A" | "B" | "C";
const BY_SLUG: Record<string, ProLayout> = {
  "it-deployment": "A",
  "managed-it": "A",
  "cyber-consulting": "B",
  "security-ops": "B",
  "cloud-migration": "C",
  "disaster-recovery": "C",
};
export const proLayout = (slug: string): ProLayout => BY_SLUG[slug] ?? "A";
