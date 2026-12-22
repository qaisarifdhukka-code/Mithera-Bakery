import type { APIRoute } from 'astro';
import { sanityClient } from '../lib/sanity';

const SITE_URL = 'https://mitherasweets.com';

const STATIC_PAGES = [
  { url: '/', priority: '1.0', changefreq: 'daily' },
  { url: '/shop', priority: '0.9', changefreq: 'daily' },
  { url: '/our-story', priority: '0.7', changefreq: 'monthly' },
  { url: '/gifting', priority: '0.8', changefreq: 'weekly' },
  { url: '/contact', priority: '0.7', changefreq: 'monthly' },
  { url: '/blog', priority: '0.8', changefreq: 'weekly' },
  { url: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { url: '/terms-and-conditions', priority: '0.3', changefreq: 'yearly' },
  { url: '/cancellation-and-refund-policy', priority: '0.3', changefreq: 'yearly' },
  { url: '/shipping-and-delivery-policy', priority: '0.3', changefreq: 'yearly' },
];

export const GET: APIRoute = async () => {
  let products: Array<{ slug: string; _updatedAt?: string; noindex?: boolean }> = [];
  let posts: Array<{ slug: string; _updatedAt?: string; noindex?: boolean }> = [];

  try {
    products = await sanityClient.fetch(
      `*[_type == "product" && defined(slug.current) && !(seo.noindex == true)]{
        "slug": slug.current,
        _updatedAt
      }`
    );
  } catch {
    products = [];
  }

  try {
    posts = await sanityClient.fetch(
      `*[_type == "blogPost" && defined(slug.current) && !(seo.noindex == true)]{
        "slug": slug.current,
        _updatedAt
      }`
    );
  } catch {
    posts = [];
  }

  const urls = [
    ...STATIC_PAGES.map(
      (p) => `
  <url>
    <loc>${SITE_URL}${p.url}</loc>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
    ),
    ...products.map(
      (p) => `
  <url>
    <loc>${SITE_URL}/product/${p.slug}</loc>
    ${p._updatedAt ? `<lastmod>${new Date(p._updatedAt).toISOString()}</lastmod>` : ''}
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
    ),
    ...posts.map(
      (p) => `
  <url>
    <loc>${SITE_URL}/blog/${p.slug}</loc>
    ${p._updatedAt ? `<lastmod>${new Date(p._updatedAt).toISOString()}</lastmod>` : ''}
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
