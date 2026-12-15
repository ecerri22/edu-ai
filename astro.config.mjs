// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Set the production URL once the domain is known (used for canonical URLs and sitemaps).
  // site: 'https://example.eu',
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
  },
});
