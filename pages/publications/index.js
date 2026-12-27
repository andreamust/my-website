import PageTitle, { titleAction } from '../../components/ui/layout/page-title';
import PublicationsContent from '../../components/page-components/publications/publications-content';
import Seo from '../../components/seo/seo';
import { getPublications } from '../../lib/content';
import { SITE_URL } from '../../lib/site';

function Publications({ publications }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Publications by Andrea Poltronieri',
    url: `${SITE_URL}/publications`,
    about: { '@id': `${SITE_URL}/#person` },
    hasPart: publications.map((p) => ({
      '@type': 'ScholarlyArticle',
      headline: p.title,
      url: `${SITE_URL}/publications/${p.id}`,
    })),
  };

  return (
    <>
      <Seo
        title="Publications"
        description={`${publications.length} research papers by Andrea Poltronieri on music information retrieval, audio chord estimation, music knowledge graphs, ontologies and AI.`}
        path="/publications"
        jsonLd={jsonLd}
      />
      <PageTitle title="Publications">
        <a href="/publications.bib" download="poltronieri.bib" className={titleAction}>
          All as .bib
        </a>
      </PageTitle>
      <PublicationsContent publications={publications} />
    </>
  );
}

export async function getStaticProps() {
  const publications = await getPublications();
  // No abstracts or other formats here, to keep the page payload small.
  return {
    props: {
      publications: publications.map(({ id, title, authors, year, venue, links, citations }) => ({
        id,
        title,
        authors,
        year,
        venue,
        links,
        bibtex: citations.bibtex,
      })),
    },
  };
}

export default Publications;
