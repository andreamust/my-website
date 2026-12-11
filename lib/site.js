// Single source of truth for site-wide identity & SEO data.
// Vercel redirects the apex domain to www, so canonical URLs must use www:
// a canonical that points to a redirecting URL confuses search engines.
export const SITE_URL = 'https://www.andreapoltronieri.com';

export const SITE_NAME = 'Andrea Poltronieri';

// The tagline is deliberately explicit ("researcher", "music information
// retrieval", "MTG", "UPF") so that search engines can tell this Andrea
// Poltronieri apart from the musician with the same name.
export const TAGLINE = 'Music Information Retrieval Researcher';

export const DEFAULT_DESCRIPTION =
  'Andrea Poltronieri is a postdoctoral researcher in Music Information Retrieval (MIR) at the Music Technology Group, Universitat Pompeu Fabra (Barcelona). PhD in Computer Science from the University of Bologna. Research on AI for music understanding, chord estimation and computational musicology.';

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-image.jpg`;

export const PERSON = {
  name: 'Andrea Poltronieri',
  givenName: 'Andrea',
  familyName: 'Poltronieri',
  jobTitle: 'Postdoctoral Researcher in Music Information Retrieval',
  email: 'andrea.poltronieri@upf.edu',
  image: `${SITE_URL}/images/AP_square.jpg`,
  worksFor: {
    '@type': 'ResearchOrganization',
    name: 'Music Technology Group, Universitat Pompeu Fabra',
    url: 'https://www.upf.edu/web/mtg',
    parentOrganization: {
      '@type': 'CollegeOrUniversity',
      name: 'Universitat Pompeu Fabra',
      url: 'https://www.upf.edu',
    },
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
