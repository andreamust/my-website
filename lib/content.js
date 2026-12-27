// Server-only helpers (used from getStaticProps / getStaticPaths).
// Everything here runs at build time, so none of it ships to the browser.
import fs from 'fs/promises';
import path from 'path';
import { slugify } from './site';

async function readJson(file) {
  const raw = await fs.readFile(path.join(process.cwd(), 'data', file), 'utf8');
  return JSON.parse(raw);
}

/** All publications, newest first, with pre-rendered citations. */
export { readBibliography as getPublications } from './bibliography';

const CITE_ARTIFACT = /\s*:contentReference\[[^\]]*\]\{[^}]*\}/g;

/** All projects, each with a URL-safe slug. */
export async function getProjects() {
  const { projects } = await readJson('projects.json');
  return projects.map((p) => ({
    ...p,
    slug: slugify(p.short_title),
    description: (p.description || '').replace(CITE_ARTIFACT, '').trim(),
  }));
}

export async function getResume() {
  const { resume } = await readJson('resume.json');
  return resume;
}
