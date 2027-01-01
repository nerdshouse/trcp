import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` is the address the site is served from. It feeds the canonical links,
// the share image and the sitemap, so change it when the Writual domain is live.
export default defineConfig({
  site: 'https://trcp-azure.vercel.app',
  integrations: [sitemap()],
});
