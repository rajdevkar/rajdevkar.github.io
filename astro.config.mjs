import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.rajdevkar.dev',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
