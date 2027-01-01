import { z, defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const metadataDefinition = () =>
  z
    .object({
      title: z.string().optional(),
      ignoreTitleTemplate: z.boolean().optional(),

      canonical: z.string().url().optional(),

      robots: z
        .object({
          index: z.boolean().optional(),
          follow: z.boolean().optional(),
        })
        .optional(),

      description: z.string().optional(),

      openGraph: z
        .object({
          url: z.string().optional(),
          siteName: z.string().optional(),
          images: z
            .array(
              z.object({
                url: z.string(),
                width: z.number().optional(),
                height: z.number().optional(),
              })
            )
            .optional(),
          locale: z.string().optional(),
          type: z.string().optional(),
        })
        .optional(),

      twitter: z
        .object({
          handle: z.string().optional(),
          site: z.string().optional(),
          cardType: z.string().optional(),
        })
        .optional(),
    })
    .optional();

const postCollection = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/data/post' }),
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),

    metadata: metadataDefinition(),
  }),
});

// Portfolio: one entry per project. A project can span several services
// (e.g. a startup's app and its marketing site), so what was delivered is a
// list; each service page shows the projects that include its service.
const projectCollection = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/data/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Mono line above the title, e.g. "Business website" or "SaaS startup" */
      kind: z.string(),
      description: z.string(),
      /** "Built for" fact */
      outcome: z.string(),
      /** "Scope" fact */
      tags: z.array(z.string()),
      /** Client work, or a product of our own */
      ownership: z.enum(['client', 'own']).default('client'),
      /** Lower comes first */
      order: z.number().default(100),
      /** Shown on the homepage */
      featured: z.boolean().default(true),
      draft: z.boolean().default(false),
      deliverables: z
        .array(
          z.object({
            service: z.enum(['website', 'web-application', 'mobile-app']),
            /** Link text, e.g. "Visit the site" or "Open the app" */
            linkLabel: z.string(),
            href: z.string().url(),
            image: image(),
            alt: z.string(),
          })
        )
        .min(1),
    }),
});

export const collections = {
  post: postCollection,
  project: projectCollection,
};
