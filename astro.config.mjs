// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Hauptdomain, gekauft (laut Marvin, 07.12.2026). Wird für Canonical und Open Graph genutzt.
  site: 'https://alexis-szappanos.de',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
