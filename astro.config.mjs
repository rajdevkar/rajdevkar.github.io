import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.rajdevkar.dev',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  // Without this the build shortens underlines to a form that Safari only learned in version 26.2.
  vite: { build: { cssTarget: ['safari16.4', 'chrome111', 'firefox114'] } },
});
