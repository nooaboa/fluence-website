import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, servicePaths } from '../data/site';

export const GET: APIRoute = async () => {
  let postPaths: string[] = [];
  try {
    const posts = await getCollection('blog');
    postPaths = posts.map((post) => `/blog/${post.slug}`);
  } catch {
    postPaths = [];
  }

  const paths = [
    '/',
    '/about',
    '/success-stories',
    '/faq',
    '/blog',
    '/contact',
    '/privacy-policy',
    '/cookie-policy',
    '/impressum',
    ...servicePaths.map((service) => `/services/${service.slug}`),
    ...postPaths,
  ];

  const urls = paths
    .map((path) => `  <url><loc>${site.url}${path === '/' ? '/' : path}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
