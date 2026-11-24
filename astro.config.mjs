// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Once the domain is live, this URL already points at the right place.
export default defineConfig({
	site: 'https://susantesterman.com',
	integrations: [mdx(), sitemap()],
});
