import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// URL de production — les URL historiques du site WordPress sont conservées
// (/about-us/, /menu/, /contact/, /blog/, /restaurant-crans-montana/, /post-1/…)
export default defineConfig({
  site: 'https://restaurantmadriz.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  integrations: [sitemap({ filter: (page) => !page.includes('/admin/') && !page.includes('/404') })],
});
