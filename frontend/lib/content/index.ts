import type { ContentProvider } from "./provider";
import { staticProvider } from "./static";

export type { ContentProvider };
export * from "./types";

/**
 * Chooses where content comes from: CONTENT_SOURCE=static (default, files in content/) or strapi.
 * Pages, templates, the menu and the sitemap import from here only, never the data files.
 * The Strapi provider is added in Phase 1B; until then every value resolves to static.
 */
export const content: ContentProvider = staticProvider;
