import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://joaodebossan.github.io',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
