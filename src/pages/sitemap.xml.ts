import type { APIRoute } from 'astro';
import { routes } from '../data/site';

// Nur Seiten, die bei Google erscheinen sollen. Impressum und Datenschutz sind "noindex" und fehlen deshalb.
// Neue Seite? Route in src/data/site.ts anlegen und hier eintragen.
const pages = [
  routes.home,
  routes.einzelunterricht,
  routes.gruppenunterricht,
  routes.indoor,
  routes.intensivkurs,
  routes.preise,
  routes.ueberMich,
  routes.heidelberg,
];

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
