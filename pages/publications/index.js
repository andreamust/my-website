import PageTitle from '../../components/ui/layout/page-title';
import PublicationsLayout from '../../components/page-components/publications/publications-layout';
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
      <PageTitle title="Publications" />
      <PublicationsLayout publications={publications} />
    </>
  );
}

export async function getStaticProps() {
  const publications = await getPublications();
  // The list only needs the APA string; keep the page payload small.
  return {
    props: {
      publications: publications.map(({ id, title, year, citations }) => ({
        id,
        title,
        year,
        citations: { apa: citations.apa },
      })),
    },
  };
}

export default Publications;
