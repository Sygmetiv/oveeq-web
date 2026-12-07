import type { ContentProvider } from "./provider";
import { staticProvider } from "./static";
import { strapiProvider } from "./strapi";

export type { ContentProvider };
export * from "./types";

/**
 * Chooses where content comes from: CONTENT_SOURCE=static (default, files in content/) or strapi.
 * Pages, templates, the menu and the sitemap import from here only, never the data files.
 * Strapi is off unless CONTENT_SOURCE=strapi is set (see .env.example and docs/strapi-content-model.md).
 */
export const content: ContentProvider = process.env.CONTENT_SOURCE === "strapi" ? strapiProvider : staticProvider;
