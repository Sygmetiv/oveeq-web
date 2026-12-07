// Lets Node run the TypeScript content files directly (no npm packages): node --experimental-strip-types --import ./scripts/ts-register.mjs <script.ts>
import { register } from "node:module";
register("./ts-resolve-hook.mjs", import.meta.url);
