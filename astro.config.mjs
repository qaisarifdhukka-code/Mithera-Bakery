// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://mitherasweets.com',
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ['sanity', '@sanity/vision'],
    },
    resolve: {
      alias: {
        // Required for Sanity Studio to work inside Astro/Vite
        '#sanity-ui-copy': '@sanity/ui/copy',
      }
    }
  }
});