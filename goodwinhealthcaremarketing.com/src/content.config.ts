import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const guides = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(), seoTitle: z.string(), description: z.string(), lead: z.string(),
    published: z.date(), updated: z.date(), order: z.number(),
    group: z.enum(["patients", "bookings", "planning"]),
  }),
});
export const collections = { guides };
