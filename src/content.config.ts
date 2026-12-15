import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import type { ImageFunction } from 'astro/content/config';

/**
 * Dates may be a real date (2027-03-01) or a [placeholder] string until the
 * client sends real content. Helpers in src/lib/format.ts handle both.
 */
const dateOrPlaceholder = z.union([z.coerce.date(), z.string()]);

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: dateOrPlaceholder,
      category: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      /** Label shown in the grey box until a photo is added. */
      imagePlaceholder: z.string().optional(),
      summary: z.string(),
      lang: z.string().default('en'),
    }),
});

const results = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/results' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      workPackage: z.enum(['WP1', 'WP2', 'WP3', 'WP4', 'WP5']),
      type: z.string(),
      available: dateOrPlaceholder,
      /** Path to the PDF in public/, e.g. /files/training-curriculum.pdf */
      file: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      coverPlaceholder: z.string().optional(),
      summary: z.string(),
      order: z.number().default(0),
      lang: z.string().default('en'),
    }),
});

const partners = defineCollection({
  loader: file('src/content/partners.json'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      country: z.string(),
      type: z.string(),
      logo: image().optional(),
      website: z.string().optional(),
      description: z.string(),
      role: z.string(),
      isCoordinator: z.boolean().default(false),
    }),
});

const workPackages = defineCollection({
  loader: file('src/content/workPackages.json'),
  schema: z.object({
    shortName: z.string(),
    title: z.string(),
    months: z.string(),
    lead: z.string(),
    description: z.string(),
    activities: z.array(z.string()),
    output: z.string(),
  }),
});

const project = defineCollection({
  loader: file('src/content/project.json'),
  schema: z.object({
    programme: z.string(),
    projectNumber: z.string(),
    duration: z.string(),
    start: z.string(),
    end: z.string(),
    coordinator: z.string(),
    countries: z.array(z.string()),
    targetGroups: z.array(z.string()),
    euGrant: z.string(),
    grantingAuthority: z.string(),
  }),
});

const slides = defineCollection({
  loader: file('src/content/slides.json'),
  schema: ({ image }) =>
    z.object({
      kicker: z.string(),
      title: z.string(),
      text: z.string(),
      ctaLabel: z.string(),
      link: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      imagePlaceholder: z.string().optional(),
    }),
});

/** Editorial copy for the homepage, keyed by language ("en"). */
const home = defineCollection({
  loader: file('src/content/home.json'),
  schema: ({ image }) =>
    z.object({
      intro: z.object({
        heading: z.string(),
        text: z.string(),
        linkLabel: z.string(),
      }),
      explainer: z.object({
        heading: z.string(),
        text: z.string(),
        image: image().optional(),
        imageAlt: z.string().optional(),
        imagePlaceholder: z.string().optional(),
        points: z.array(
          z.object({
            icon: z.enum(['teacher', 'curriculum', 'shield']),
            title: z.string(),
            text: z.string(),
          }),
        ),
      }),
      workPackages: z.object({ heading: z.string(), linkLabel: z.string() }),
      results: z.object({ heading: z.string() }),
      impact: z.object({
        heading: z.string(),
        text: z.string(),
        items: z.array(z.string()),
      }),
      news: z.object({ heading: z.string(), linkLabel: z.string() }),
    }),
});

const headingText = z.object({ heading: z.string(), text: z.string() });

/** The PageHeader at the top of inner pages. */
const pageHeader = (image: ImageFunction) =>
  z.object({
    kicker: z.string(),
    heading: z.string(),
    text: z.string(),
    image: image().optional(),
    imageAlt: z.string().optional(),
    imagePlaceholder: z.string().optional(),
  });

/** Editorial copy for the About page, keyed by language ("en"). */
const about = defineCollection({
  loader: file('src/content/about.json'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      header: pageHeader(image),
      background: z.object({
        heading: z.string(),
        paragraphs: z.array(z.string()),
        factsHeading: z.string(),
      }),
      objectives: headingText.extend({
        items: z.array(z.object({ title: z.string(), text: z.string() })),
      }),
      targetGroups: headingText,
      workPackages: headingText.extend({ linkLabel: z.string() }),
      partners: headingText.extend({ linkLabel: z.string() }),
    }),
});

/** Editorial copy for the Partners page, keyed by language ("en"). */
const partnersPage = defineCollection({
  loader: file('src/content/partners-page.json'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      header: pageHeader(image),
      consortium: headingText,
    }),
});

/** Editorial copy for the Activities page, keyed by language ("en"). */
const activitiesPage = defineCollection({
  loader: file('src/content/activities-page.json'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      header: pageHeader(image),
      overview: headingText.extend({ jumpLabel: z.string() }),
      relatedResultsHeading: z.string(),
    }),
});

/** Editorial copy for the Results page, keyed by language ("en"). */
const resultsPage = defineCollection({
  loader: file('src/content/results-page.json'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      header: pageHeader(image),
      list: headingText,
    }),
});

export const collections = {
  news,
  results,
  partners,
  workPackages,
  project,
  slides,
  home,
  about,
  partnersPage,
  activitiesPage,
  resultsPage,
};
