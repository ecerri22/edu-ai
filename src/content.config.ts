import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import type { ImageFunction } from 'astro/content/config';

/**
 * Dates may be a real date (2027-03-01) or a [placeholder] string until the
 * client sends real content. Helpers in src/lib/format.ts handle both.
 */
/** Icon names available in src/components/IconList.astro */
const iconName = z.enum(['teacher', 'curriculum', 'shield', 'consent', 'lock', 'people', 'laptop', 'school']);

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
    /** Public contact details, shown in the footer and on the Contact page. */
    contact: z.object({
      email: z.string(),
      organisation: z.string(),
      address: z.string(),
    }),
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
            icon: iconName,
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

/** Editorial copy for the Press page, keyed by language ("en"). */
const pressPage = defineCollection({
  loader: file('src/content/press-page.json'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      header: pageHeader(image),
      list: headingText,
    }),
});

/** Editorial copy for the Research methodology page, keyed by language ("en"). */
const methodologyPage = defineCollection({
  loader: file('src/content/methodology-page.json'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** The research work package: its months, lead and results are shown on the page. */
      workPackage: z.string(),
      description: z.string(),
      header: pageHeader(image),
      approach: z.object({
        heading: z.string(),
        paragraphs: z.array(z.string()),
        factsHeading: z.string(),
        facts: z.array(z.object({ label: z.string(), value: z.string() })),
      }),
      steps: headingText.extend({
        items: z.array(z.object({ title: z.string(), meta: z.string().optional(), text: z.string() })),
      }),
      participants: headingText,
      ethics: headingText.extend({
        points: z.array(z.object({ icon: iconName, title: z.string(), text: z.string() })),
      }),
      findings: headingText.extend({ linkLabel: z.string(), empty: z.string() }),
    }),
});

/** Editorial copy for the Capacity building page, keyed by language ("en"). */
const capacityPage = defineCollection({
  loader: file('src/content/capacity-page.json'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** The training work package: its months, lead and results are shown on the page. */
      workPackage: z.string(),
      description: z.string(),
      header: pageHeader(image),
      approach: z.object({
        heading: z.string(),
        paragraphs: z.array(z.string()),
        factsHeading: z.string(),
        facts: z.array(z.object({ label: z.string(), value: z.string() })),
      }),
      modules: headingText.extend({
        items: z.array(z.object({ title: z.string(), meta: z.string().optional(), text: z.string() })),
      }),
      formats: headingText.extend({
        points: z.array(z.object({ icon: iconName, title: z.string(), text: z.string() })),
      }),
      audience: headingText.extend({ items: z.array(z.string()) }),
      materials: headingText.extend({ linkLabel: z.string(), empty: z.string() }),
      cta: headingText.extend({ linkLabel: z.string() }),
    }),
});

/** Editorial copy and contact details for the Contact page, keyed by language ("en"). */
const contactPage = defineCollection({
  loader: file('src/content/contact-page.json'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      header: pageHeader(image),
      /** Extra coordinator details for the Contact page; email and address live in project.json. */
      coordinator: z.object({
        contactPerson: z.string(),
        phone: z.string(),
      }),
      partners: headingText.extend({ linkLabel: z.string() }),
      /** Social media profiles, e.g. { "label": "LinkedIn", "url": "https://…" }. Hidden while empty. */
      social: z.object({
        heading: z.string(),
        links: z.array(z.object({ label: z.string(), url: z.url() })),
      }),
    }),
});

/** Legal pages (privacy policy) as Markdown: src/content/legal/<id>.md */
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    intro: z.string().optional(),
    /** Shown as "Last updated: …" at the end of the page. */
    updated: dateOrPlaceholder,
    lang: z.string().default('en'),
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
  pressPage,
  methodologyPage,
  capacityPage,
  contactPage,
  legal,
};
