// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // TODO: Domain von Alexis eintragen (wird für Canonical und Open Graph genutzt)
  site: 'https://alexis-golf.de', // Wunschdomain laut Marvin (06.12.2026), Registrierung offen
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
