// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
const isProd = process.env.NODE_ENV === 'production';
const site = process.env.PUBLIC_SITE ?? 'https://liquidos.ai';
const base = process.env.PUBLIC_BASE_PATH ?? (isProd ? '/' : '/');

export default defineConfig({
  site,
  base,
  vite: {
    plugins: [tailwindcss()]
  }
});
