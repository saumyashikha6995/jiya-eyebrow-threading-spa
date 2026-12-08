import { defineConfig } from 'astro/config';

// Static output: `npm run build` writes plain HTML/CSS to dist/,
// which can be uploaded to Hostinger (public_html) or any static host.
export default defineConfig({
  output: 'static',
  build: { format: 'directory' },
});
