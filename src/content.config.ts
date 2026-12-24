/**
 * Content collections: services, portfolio, posts, categories and team.
 * Image paths must point at local files under /assets/.
 */
import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const assetImage = z.string().startsWith("/assets/");

const services = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    image: assetImage,
    icon: assetImage,
    order: z.number(),
  }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/portfolio" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    heroImage: assetImage,
    order: z.number(),
    /** One wide photograph, then two for the pair below it */
    gallery: z.array(z.object({ src: assetImage, alt: z.string() })),
    category: z.string(),
    location: z.string(),
    completed: z.string(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    /** Square crop */
    heroImage: assetImage,
    /** 3:2 crop */
    wideImage: assetImage,
    /** 6:5 crop */
    landscapeImage: assetImage,
    author: reference("team"),
    order: z.number(),
  }),
});

const categories = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/categories" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/team" }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    bio: z.string(),
    photo: assetImage,
    /** Portrait with room above the head for the name */
    cardPhoto: assetImage,
    avatar: assetImage.optional(),
    order: z.number(),
  }),
});

export const collections = { services, portfolio, posts, categories, team };
