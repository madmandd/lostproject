import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://madmandd.github.io',
  base: '/tire-hub',
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory' },
});
