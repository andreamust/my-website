import Link from 'next/link';
import Seo from '../../components/seo/seo';
import StaticWindow from '../../components/ui/windows/static-window';
import CiteBox from '../../components/page-components/publications/cite-box';
import { getPublications } from '../../lib/content';
import { SITE_URL } from '../../lib/site';

const CONFERENCE_TYPES = ['paper-conference'];

function PublicationPage({ pub }) {
  const authors = pub.author.map((a) =>
    [a.given, a['dropping-particle'], a.family].filter(Boolean).join(' ')
  );
  const venue = pub['container-title'];
  const month = pub.issued?.['date-parts']?.[0]?.[1];
  const path = `/publications/${pub.id}`;
  const description = pub.abstract
    ? pub.abstract.slice(0, 155).replace(/\s+\S*$/, '') + '…'
    : `${pub.title} — publication by Andrea Poltronieri${venue ? `, ${venue}` : ''}.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: pub.title,
    name: pub.title,
    url: `${SITE_URL}${path}`,
    author: pub.author.map((a) => {
      const isMe = a.family === 'Poltronieri' && a.given === 'Andrea';
      return isMe
        ? { '@id': `${SITE_URL}/#person` }
        : { '@type': 'Person', name: [a.given, a['dropping-particle'], a.family].filter(Boolean).join(' ') };
    }),
    datePublished: pub.year ? String(pub.year) : undefined,
    isPartOf: venue ? { '@type': 'PublicationIssue', name: venue } : undefined,
    sameAs: pub.URL || undefined,
    abstract: pub.abstract || undefined,
    inLanguage: 'en',
  };

  return (
    <>
      <Seo title={pub.title} description={description} path={path} type="article" jsonLd={jsonLd}>
        {/* Highwire Press tags: what Google Scholar reads to index papers. */}
        <meta name="citation_title" content={pub.title} />
        {pub.author.map((a, i) => (
          <meta
            key={i}
            name="citation_author"
            content={`${[a['dropping-particle'], a.family].filter(Boolean).join(' ')}, ${a.given}`}
          />
        ))}
        {pub.year && (
          <meta
            name="citation_publication_date"
            content={month ? `${pub.year}/${String(month).padStart(2, '0')}` : String(pub.year)}
          />
        )}
        {venue && (
          <meta
            name={CONFERENCE_TYPES.includes(pub.type) ? 'citation_conference_title' : 'citation_journal_title'}
            content={venue}
          />
        )}
        {pub.volume && <meta name="citation_volume" content={pub.volume} />}
        {pub.DOI && <meta name="citation_doi" content={pub.DOI} />}
        {pub.URL && <meta name="citation_public_url" content={pub.URL} />}
        {pub.URL && /\.pdf($|\?)/i.test(pub.URL) && <meta name="citation_pdf_url" content={pub.URL} />}
        {pub.abstract && <meta name="citation_abstract" content={pub.abstract} />}
      </Seo>

      <StaticWindow title={pub.id} closeHref="/publications">
        <nav aria-label="Breadcrumb" className="text-sm font-modernMono">
          <Link href="/publications">← All publications</Link>
        </nav>
        <h1 className="text-2xl md:text-3xl font-modernBold dark:text-blackpalette-900 underline decoration-wavy decoration-lime decoration-4 underline-offset-4">
          {pub.title}
        </h1>
        <h2 className="text-xl font-modernBold">Authors</h2>
        <p className="text-md dark:text-blackpalette-900">
          {authors.map((name, i) => (
            <span key={i}>
              {name === 'Andrea Poltronieri' ? <strong>{name}</strong> : name}
              {i < authors.length - 1 ? ', ' : ''}
            </span>
          ))}
        </p>
        <h2 className="text-xl font-modernBold">Published in</h2>
        <p className="text-md italic dark:text-blackpalette-900">
          {venue || 'To be published'}
          {pub.year ? ` (${pub.year})` : ''}
        </p>
        {pub.abstract && (
          <>
            <h2 className="text-xl font-modernBold">Abstract</h2>
            <p className="text-md leading-relaxed dark:text-blackpalette-900">{pub.abstract}</p>
          </>
        )}
        {pub.URL && (
          <a
            href={pub.URL}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start no-underline text-lg bg-cerise hover:bg-lime text-whitepalette hover:text-blackpalette-900 hover:font-normal font-bold py-2 px-4 rounded"
          >
            Read the paper ↗
          </a>
        )}
        <h2 className="text-xl font-modernBold">Cite</h2>
        <CiteBox citations={pub.citations} />
      </StaticWindow>
    </>
  );
}

export async function getStaticPaths() {
  const pubs = await getPublications();
  return {
    paths: pubs.map((p) => ({ params: { publicationid: p.id } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const pubs = await getPublications();
  const pub = pubs.find((p) => p.id === params.publicationid);
  return { props: { pub: JSON.parse(JSON.stringify(pub)) } };
}

export default PublicationPage;
