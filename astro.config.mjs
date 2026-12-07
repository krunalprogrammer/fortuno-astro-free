// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set `site` to your deployed URL so canonical/OG URLs and the sitemap are absolute.
export default defineConfig({
  site: 'https://example.com',
  integrations: [sitemap()],
});
