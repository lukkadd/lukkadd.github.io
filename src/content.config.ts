import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    number: z.number().int().positive(),
    title: z.string(),
    description: z.string().trim(),
    author: z.string(),
    publishDate: z.coerce.date(),
    image: z.object({ src: z.url(), alt: z.string() }),
    tags: z.array(reference("tags")).default([]),
    relatedUrls: z.array(reference("blog")).default([]),
  }),
});

const tags = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/tags" }),
  schema: z.object({
    label: z.string(),
    image: z.object({ src: z.string(), alt: z.string() }).optional(),
  }),
});

export const collections = { blog, tags };
