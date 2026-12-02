// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aivalidator.hu',
  trailingSlash: 'always',
  build: {
    // /utmutato/index.html → served as /utmutato/ by any static host
    format: 'directory',
  },
  i18n: {
    // Hungarian lives at the root; English (and later Dutch) get a prefix.
    locales: ['hu', 'en'],
    defaultLocale: 'hu',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap()],
});
