#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = (process.env.VITE_SITE_URL || 'https://greenmart.thephung.io.vn').replace(/\/+$/, '');
const OUTPUT_PATH = path.join(__dirname, '../public/sitemap.xml');
const today = new Date().toISOString().split('T')[0];

const routes = [
  { url: '/', changefreq: 'daily', priority: '1.0' },
  { url: '/home', changefreq: 'daily', priority: '0.95' },
  { url: '/category', changefreq: 'daily', priority: '0.9' },
  { url: '/flash-sale', changefreq: 'daily', priority: '0.9' },
  { url: '/search', changefreq: 'weekly', priority: '0.8' },
  { url: '/about', changefreq: 'monthly', priority: '0.7' },
  { url: '/policy/shipping', changefreq: 'monthly', priority: '0.6' },
  { url: '/policy/return', changefreq: 'monthly', priority: '0.6' },
  { url: '/policy/privacy', changefreq: 'monthly', priority: '0.5' },
  { url: '/policy/terms', changefreq: 'monthly', priority: '0.5' },
  { url: '/login', changefreq: 'monthly', priority: '0.5' },
  { url: '/register', changefreq: 'monthly', priority: '0.5' },
];

let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
for (const r of routes) {
  xml += `  <url>\n    <loc>${BASE_URL}${r.url}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>\n`;
}
xml += `</urlset>\n`;

fs.writeFileSync(OUTPUT_PATH, xml, 'utf8');
console.log(`Sitemap generated for ${BASE_URL} (${routes.length} routes)`);
