import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const domains = {
  dental: "goodwindentalmarketing.com",
  vets: "goodwinvetmarketing.com",
  trades: "goodwintradesmarketing.com",
  care: "goodwincarehomemarketing.com",
};
const key = process.env.SITE_KEY || "dental";
if (!domains[key]) throw new Error(`Unknown SITE_KEY: ${key}`);

export default defineConfig({
  site: `https://${domains[key]}`,
  outDir: `./dist/${key}`,
  publicDir: `./public/${key}`,
  cacheDir: `./node_modules/.astro-${key}`,
  trailingSlash: "always",
  vite: { define: { __SITE_KEY__: JSON.stringify(key) } },
  integrations: [sitemap({ filter: (page) => !/\/(thanks|404)\/$/.test(page) })],
});
