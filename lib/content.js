// Server-only helpers (used from getStaticProps / getStaticPaths).
// Everything heavy — notably citation-js — runs at build time, so none of it
// ships to the browser.
import fs from 'fs/promises';
import path from 'path';
import { slugify } from './site';

async function readJson(file) {
  const raw = await fs.readFile(path.join(process.cwd(), 'data', file), 'utf8');
  return JSON.parse(raw);
}

export function publicationYear(pub) {
  return pub.issued?.['date-parts']?.[0]?.[0] ?? null;
}

function formatCitations(Cite, pub) {
  const out = { apa: '', bibtex: '', ris: '' };
  try {
    const cite = new Cite(pub);
    out.bibtex = cite.format('bibtex');
    out.ris = cite.format('ris');
    // APA without the URL, which is rendered separately as a link.
    const noUrl = new Cite({ ...pub, URL: undefined });
    out.apa = noUrl.format('bibliography', {
      format: 'text',
      template: 'apa',
      lang: 'en-US',
    }).trim();
  } catch (e) {
    console.error('Citation error for', pub.id, e.message);
  }
  return out;
}

/** All publications, newest first, with pre-rendered citations. */
export async function getPublications() {
  const data = await readJson('publications.json');
  const { default: Cite } = await import('citation-js');
  return data
    .map((pub) => ({
      ...pub,
      year: publicationYear(pub),
      citations: formatCitations(Cite, pub),
    }))
    .sort((a, b) => (b.year || 0) - (a.year || 0));
}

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
