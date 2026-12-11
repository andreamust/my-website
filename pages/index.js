import HomeHero from '../components/page-components/home/home-hero';
import HomeBio from '../components/page-components/home/home-bio';
import Seo from '../components/seo/seo';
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

function Home() {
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
      <HomeHero>
        <HomeBio />
      </HomeHero>
    </>
  );
}

export default Home;
