// Single source of truth for site-wide identity & SEO data.
// Vercel redirects the apex domain to www, so canonical URLs must use www:
// a canonical that points to a redirecting URL confuses search engines.
export const SITE_URL = 'https://www.andreapoltronieri.com';

export const SITE_NAME = 'Andrea Poltronieri';

// The tagline is deliberately explicit ("researcher", "music information
// retrieval") so that search engines can tell this Andrea Poltronieri apart
// from the musician with the same name.
export const TAGLINE = 'Music Information Retrieval Researcher';

export const DEFAULT_DESCRIPTION =
  'Andrea Poltronieri is a music information retrieval (MIR) researcher and ML Music Data Scientist at Apple. PhD in Computer Science, University of Bologna. Research on AI for music understanding, chord estimation and computational musicology.';

// The one place to change the public contact address.
// The contact address, reversed and in base64, so that it never appears as plain
// text in the pages, the scripts or this repository. To change it, run:
//   node -p "btoa([...'you@example.com'].reverse().join(''))"
const ENCODED_EMAIL = 'bW9jLmxpYW1nQDEyaXJlaW5vcnRsb3AuYWVyZG5h';
export const getContactEmail = () => [...atob(ENCODED_EMAIL)].reverse().join('');

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-image.jpg`;

export const PERSON = {
  name: 'Andrea Poltronieri',
  givenName: 'Andrea',
  familyName: 'Poltronieri',
  jobTitle: 'ML Music Data Scientist',
  image: `${SITE_URL}/images/AP_square.jpg`,
  worksFor: {
    '@type': 'Organization',
    name: 'Apple',
    url: 'https://www.apple.com',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Bologna',
    url: 'https://www.unibo.it',
  },
  // Every profile listed here should link back to SITE_URL: these reciprocal
  // links are the strongest signal for name disambiguation.
  sameAs: [
    'https://github.com/andreamust',
    'https://orcid.org/0000-0003-3848-7574',
    'https://www.linkedin.com/in/andrea-poltronieri21',
    'https://scholar.google.com/citations?user=lmjUSxUAAAAJ&hl=en',
    'https://www.unibo.it/sitoweb/andrea.poltronieri2/en',
    'https://twitter.com/andpoltronieri',
  ],
  knowsAbout: [
    'Music Information Retrieval',
    'Computational Musicology',
    'Audio Chord Estimation',
    'Deep Learning for Music',
    'Semantic Web',
    'Knowledge Graphs',
    'Ontology Engineering',
  ],
};

export function personJsonLd() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    ...PERSON,
  };
}

export function absoluteUrl(path = '/') {
  if (path.startsWith('http')) return path;
  return `${SITE_URL}${path === '/' ? '' : path}`;
}

export function slugify(text) {
  return text
    .toString()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
