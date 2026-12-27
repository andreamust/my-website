// Reads data/publications.bib and prepares every citation format.
// Build-time only: nothing in here is sent to the browser.
import fs from 'fs/promises';
import path from 'path';
import { Cite, plugins } from '@citation-js/core';
import '@citation-js/plugin-bibtex';
import '@citation-js/plugin-csl';

// Fields that only this site uses; they never end up in an exported citation.
const SITE_FIELDS = ['venue', 'code', 'pdf', 'abstract'];

const stripTags = (s = '') => s.replace(/<[^>]+>/g, '');

/** The entry exactly as written in the .bib file, minus the site-only fields. */
function exportBibtex(source) {
  return source
    .split('\n')
    .filter((line) => !SITE_FIELDS.some((f) => new RegExp(`^\\s*${f}\\s*=`, 'i').test(line)))
    .join('\n')
    .trim();
}

const GENRES = { phdthesis: 'Doctoral dissertation', techreport: 'Technical report' };
const RIS_TYPES = { article: 'JOUR', inproceedings: 'CONF', phdthesis: 'THES', techreport: 'RPRT' };

function toRis({ type, title, authors, container, raw, url }) {
  const [firstPage, lastPage] = (raw.pages || '').split(/-+/);
  return [
    ['TY', RIS_TYPES[type] || 'GEN'],
    ...authors.map(({ given, family }) => ['AU', `${family}, ${given}`]),
    ['TI', title],
    ['T2', container],
    ['PB', raw.publisher || raw.school || raw.institution || (type === 'misc' && raw.eprint ? 'arXiv' : null)],
    ['PY', raw.year],
    ['VL', raw.volume],
    ['IS', raw.number],
    ['SP', firstPage],
    ['EP', lastPage],
    ['DO', raw.doi],
    ['UR', url],
    ['ER', ''],
  ]
    .filter(([tag, value]) => value || tag === 'ER')
    .map(([tag, value]) => `${tag}  - ${value}`)
    .join('\n');
}

function toPublication(source) {
  const [{ type, label, properties: raw }] = plugins.input.data(source, plugins.input.type(source));
  const bibtexSource = exportBibtex(source);
  const [csl] = new Cite(bibtexSource).data;
  const text = (field) => (raw[field] || '').replace(/\\([%&#$])/g, '$1').replace(/--/g, '–');

  // Google Scholar writes arXiv papers as journal={arXiv preprint arXiv:2509.01588}.
  const arxivId = raw.eprint || raw.journal?.match(/arXiv:(\d{4}\.\d{4,5})/i)?.[1];
  const arxiv = arxivId ? `https://arxiv.org/abs/${arxivId}` : null;
  const published = raw.url || (raw.doi ? `https://doi.org/${raw.doi}` : null);

  const title = stripTags(csl.title);
  const authors = csl.author.map(({ given, family, ...a }) => ({
    given,
    family: [a['non-dropping-particle'] || a['dropping-particle'], family].filter(Boolean).join(' '),
  }));
  const container = text('booktitle') || text('journal') || null;

  // Small corrections, so that the APA text follows the style guide.
  const apa = new Cite({
    ...csl,
    issued: { 'date-parts': [[Number(raw.year)]] },
    URL: published || arxiv || undefined,
    genre: GENRES[type],
    publisher: csl.publisher || (type === 'misc' && raw.eprint ? 'arXiv' : undefined),
  });

  return {
    id: label,
    type,
    title,
    authors,
    year: Number(raw.year) || null,
    month: Number(raw.month) || null,
    venue: text('venue') || text('booktitle') || text('journal') || null,
    container,
    volume: raw.volume || null,
    pages: raw.pages || null,
    doi: raw.doi || null,
    abstract: text('abstract') || null,
    links: {
      published,
      arxiv,
      pdf: raw.pdf || (/\.pdf$/i.test(raw.url || '') ? raw.url : null)
        || (arxivId ? `https://arxiv.org/pdf/${arxivId}` : null),
      code: raw.code || null,
    },
    citations: {
      bibtex: bibtexSource,
      apa: apa.format('bibliography', { format: 'text', template: 'apa', lang: 'en-US' }).trim(),
      ris: toRis({ type, title, authors, container, raw, url: published || arxiv }),
    },
  };
}

/** All publications, newest year first, otherwise in the order of the file. */
export async function readBibliography() {
  const file = await fs.readFile(path.join(process.cwd(), 'data', 'publications.bib'), 'utf8');
  const entries = file.split(/^(?=@\w+\{)/m).filter((chunk) => chunk.startsWith('@'));
  return entries.map(toPublication).sort((a, b) => (b.year || 0) - (a.year || 0));
}
