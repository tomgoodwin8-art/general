import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://goodwinhealthcaremarketing.com",
  trailingSlash: "always",
  integrations: [sitemap({ filter: (page) => !/\/(thanks|404)\/$/.test(page) })],
});
