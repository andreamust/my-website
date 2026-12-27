// Adds a paper to data/publications.bib from its arXiv id or DOI:
//   npm run add-paper -- 2610.34247
//   npm run add-paper -- 10.1038/s41597-023-02410-w
import fs from 'fs/promises';

const FILE = new URL('../data/publications.bib', import.meta.url);
const input = (process.argv[2] || '').trim();
const arxiv = input.match(/^(?:https?:\/\/arxiv\.org\/(?:abs|pdf)\/|arxiv:)?(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?$/i)?.[1];
const doi = arxiv ? `10.48550/arXiv.${arxiv}` : input.match(/10\.\d{4,9}\/\S+/)?.[0];

const fail = (message) => {
  console.error(message);
  process.exit(1);
};
if (!doi) fail('Usage: npm run add-paper -- <arXiv id or DOI>');

const res = await fetch(`https://doi.org/${doi}`, {
  headers: { Accept: 'application/vnd.citationstyles.csl+json' },
});
if (!res.ok) fail(`No record found for ${doi} (HTTP ${res.status}).`);
const csl = await res.json();

const clean = (s) => [s].flat()[0]?.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const tex = (s) => s.replace(/([%&#$])/g, '\\$1');
const ascii = (s) => s.normalize('NFD').replace(/[^a-z0-9]/gi, '').toLowerCase();
const comparable = (s) => ascii(s.replace(/[{}]/g, ''));

const title = clean(csl.title);
const [year, month] = (csl.issued || csl.published)?.['date-parts']?.[0] ?? [];
const authors = (csl.author || []).map((a) =>
  a.given ? `${[a['non-dropping-particle'], a.family].filter(Boolean).join(' ')}, ${a.given}` : a.family || a.literal);
if (!title || !year || !authors.length) fail('The record has no title, year or authors; please add it by hand.');

const bib = await fs.readFile(FILE, 'utf8');
const known = [...bib.matchAll(/^\s*title\s*=\s*\{(.*)\},?$/gm)].map((m) => comparable(m[1]));
if (known.includes(comparable(title))) fail(`Already listed: ${title}`);

const STOP = new Set(['a', 'an', 'the', 'on', 'of', 'for', 'from', 'with', 'in', 'can', 'does', 'do', 'is', 'are', 'towards']);
const word = title.split(/[\s:–—]+/).map(ascii).find((w) => w && !STOP.has(w));
const key = `${ascii(authors[0].split(',')[0])}${year}${word}`;
if (bib.includes(`{${key},`)) fail(`The key ${key} is already used; please add this paper by hand.`);

const container = clean(csl['container-title']);
const journal = /^(article-journal|journal-article)$/.test(csl.type);
const kind = arxiv || !container ? 'misc' : journal ? 'article' : 'inproceedings';

const fields = {
  title: tex(title),
  author: authors.join(' and '),
  [journal ? 'journal' : 'booktitle']: arxiv ? null : container && tex(container),
  volume: csl.volume,
  number: csl.issue,
  pages: csl.page?.replace(/[-–]+/, '--'),
  year,
  month,
  doi: arxiv ? null : doi,
  eprint: arxiv,
  archiveprefix: arxiv && 'arXiv',
  venue: arxiv ? 'arXiv' : null,
  abstract: csl.abstract && tex(clean(csl.abstract)),
};
const entry = [
  `@${kind}{${key},`,
  ...Object.entries(fields).filter(([, v]) => v).map(([k, v]) => `  ${k.padEnd(13)} = {${v}},`),
  '}',
  '',
  '',
].join('\n');

await fs.writeFile(FILE, bib.replace(/^@/m, () => `${entry}@`));
console.log(`Added ${key}: ${title}\nCheck it in data/publications.bib, and set "venue" and "code" if you have them.`);
