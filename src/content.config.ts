import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(""),
    date: z.coerce.date(),
    draft: z.boolean().optional().default(false),
  }),
});

const home = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/home" }),
  schema: z.object({
    title: z.string(),
  }),
});

export const collections = { blog, home };
