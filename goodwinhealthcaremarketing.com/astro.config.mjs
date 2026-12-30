import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { lastChanged } from "./src/dates.mjs";

export default defineConfig({
  site: "https://goodwinhealthcaremarketing.com",
  trailingSlash: "always",
  integrations: [
    sitemap({
      filter: (page) => !/\/(thanks|404)\/$/.test(page),
      serialize(item) {
        const lastmod = lastChanged(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
});
