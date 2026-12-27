// Writes public/sitemap.xml and public/publications.bib. Runs automatically before every `npm run build`.
import fs from 'fs/promises';
import { SITE_URL, slugify } from '../lib/site.mjs';

const read = (file) => fs.readFile(new URL(`../data/${file}`, import.meta.url), 'utf8');

const bib = await read('publications.bib');
await fs.writeFile(new URL('../public/publications.bib', import.meta.url), bib);

const papers = [...bib.matchAll(/^@\w+\{([^,\s]+),/gm)].map((m) => m[1]);
const { projects } = JSON.parse(await read('projects.json'));

const urls = [
  '',
  '/publications',
  '/projects',
  '/resume',
  '/contact',
  ...papers.map((id) => `/publications/${id}`),
  ...projects.map((p) => `/projects/${slugify(p.short_title)}`),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${SITE_URL}${url}</loc></url>`).join('\n')}
</urlset>
`;
await fs.writeFile(new URL('../public/sitemap.xml', import.meta.url), xml);
console.log(`Sitemap: ${urls.length} pages`);
