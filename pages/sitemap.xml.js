import { getProjects, getPublications } from '../lib/content';
import { SITE_URL } from '../lib/site';

const staticPages = [
  { url: '/', priority: '1.0', changefreq: 'monthly' },
  { url: '/publications', priority: '0.9', changefreq: 'monthly' },
  { url: '/projects', priority: '0.8', changefreq: 'monthly' },
  { url: '/resume', priority: '0.8', changefreq: 'monthly' },
  { url: '/contact', priority: '0.5', changefreq: 'yearly' },
];

function SitemapXML() {
  return null;
}

export async function getServerSideProps({ res }) {
  const [publications, projects] = await Promise.all([getPublications(), getProjects()]);

  const pages = [
    ...staticPages,
    ...publications.map((p) => ({ url: `/publications/${p.id}`, priority: '0.7', changefreq: 'yearly' })),
    ...projects.map((p) => ({ url: `/projects/${p.slug}`, priority: '0.6', changefreq: 'yearly' })),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    ({ url, priority, changefreq }) => `  <url>
    <loc>${SITE_URL}${url === '/' ? '' : url}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate');
  res.write(sitemap);
  res.end();
  return { props: {} };
}

export default SitemapXML;
