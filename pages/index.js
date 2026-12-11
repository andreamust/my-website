import HomeHero from '../components/page-components/home/home-hero';
import HomeBio from '../components/page-components/home/home-bio';
import Seo from '../components/seo/seo';
import { getPublications } from '../lib/content';
import { SITE_NAME, SITE_URL, TAGLINE, DEFAULT_DESCRIPTION } from '../lib/site';

const profileJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${SITE_URL}/#profilepage`,
  url: SITE_URL,
  name: 'Andrea Poltronieri — Music Information Retrieval Researcher',
  mainEntity: { '@id': `${SITE_URL}/#person` },
  isPartOf: { '@id': `${SITE_URL}/#website` },
};

function Home({ latest }) {
  return (
    <>
      <Seo
        title={TAGLINE}
        fullTitle={`${SITE_NAME} · ${TAGLINE}`}
        description={DEFAULT_DESCRIPTION}
        path="/"
        type="profile"
        jsonLd={profileJsonLd}
      />
      <HomeHero latest={latest}>
        <HomeBio />
      </HomeHero>
    </>
  );
}

export async function getStaticProps() {
  const pubs = await getPublications();
  return {
    props: {
      latest: pubs.slice(0, 3).map((p) => ({
        id: p.id,
        title: p.title,
        year: p.year,
        venue: p['container-title'] || 'Forthcoming',
      })),
    },
  };
}

export default Home;
