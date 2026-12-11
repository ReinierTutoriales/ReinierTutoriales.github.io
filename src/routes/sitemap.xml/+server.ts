import { portfolioPages, SITE_ORIGIN } from '#lib/seo.server.js';
export const prerender = true;
export function GET() {
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${portfolioPages.map(page => `<url><loc>${SITE_ORIGIN}${page.path}</loc>${page.modifiedAt ? `<lastmod>${page.modifiedAt}</lastmod>` : ''}</url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
