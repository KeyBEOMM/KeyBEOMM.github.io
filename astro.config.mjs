import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://keybeomm.github.io',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
});
