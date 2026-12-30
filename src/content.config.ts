import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/** Blog posts (§6). MDX. */
const posts = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Search-result description (120-160 chars). Falls back to description. */
    metaDescription: z.string().optional(),
    targetQuery: z.string().optional(),
    funnelsTo: z.string().optional(),
    pubDate: z.coerce.date(),
    /** Set when the substance of a post changes. Shown on the page and in schema. */
    updated: z.coerce.date().optional(),
    /** Post ids to show as further reading. */
    related: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    faqs: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .default([]),
  }),
});

/** Case studies (§3). */
const caseStudies = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/case-studies" }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    description: z.string(),
    metaDescription: z.string().optional(),
    result: z.string(),
    sector: z.string().optional(),
    /** When the work happened, e.g. "2013 to 2016". Leave out if unsure. */
    period: z.string().optional(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // CRO task 6: optional client quote + attribution, rendered when present.
    quote: z.string().optional(),
    quoteAuthor: z.string().optional(),
    order: z.number().default(0),
  }),
});

/** Testimonials (§4.9). Real only — never invented. */
const testimonials = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/testimonials" }),
  schema: z.object({
    quote: z.string(),
    author: z.string(),
    role: z.string(),
    // Optional avatar (path under /public, e.g. /images/testimonials/foo.jpg).
    image: z.string().optional(),
    order: z.number().default(0),
  }),
});

/** Talks (§7). Markdown body = transcript. */
const talks = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/talks" }),
  schema: z.object({
    title: z.string(),
    abstract: z.string(),
    metaDescription: z.string().optional(),
    order: z.number().default(0),
    runtime: z.string().optional(),
    format: z.string().optional(),
    slideCount: z.number().optional(),
    deck: z.string().optional(),
  }),
});

/** Press items / coverage (§8). */
const pressItems = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/press-items" }),
  schema: z.object({
    outlet: z.string(),
    title: z.string(),
    url: z.string().url().optional(),
    note: z.string().optional(),
    client: z.string().optional(),
    logo: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { posts, caseStudies, testimonials, talks, pressItems };
