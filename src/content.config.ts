import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const post = z.object({
  title: z.string(),
  date: z.coerce.date(),
  cover: z.string().optional(),
  spotify: z.string().url().optional(),
  tags: z.array(z.string()).optional(),
});

export const collections = {
  episodes: defineCollection({ loader: glob({ pattern: "*.md", base: "./src/content/episodes" }), schema: post }),
  pantry: defineCollection({ loader: glob({ pattern: "*.md", base: "./src/content/pantry" }), schema: post }),
};
