import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Keep `site` identical to `url` in src/data/site.ts (used for sitemap + canonical links).
export default defineConfig({
  site: "https://your-domain.com",
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  build: { inlineStylesheets: "always" },
  vite: { plugins: [tailwindcss()] },
});
