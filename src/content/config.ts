import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
    type: 'content',
    // Type-check frontmatter using a schema
    schema: z.object({
        // Core fields
        title: z.string(),
        description: z.string(),

        // Date fields
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),

        // Media
        heroImage: z.string().optional(),

        // Author info
        author: z.string().default('Perfect Vision Eye Care'),

        // Categorization
        category: z.string().default('Eye Care'),
        tags: z.array(z.string()).optional(),

        // SEO fields
        keywords: z.array(z.string()).optional(),
        featured: z.boolean().default(false),

        // Reading experience
        readingTime: z.number().optional(), // in minutes

        // Social sharing
        ogImage: z.string().optional(),
        twitterImage: z.string().optional(),
    }),
});

export const collections = { blog };
