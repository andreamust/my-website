import Link from 'next/link';
import DocumentWindow from '../../components/ui/windows/document-window';
import Seo from '../../components/seo/seo';
import Authors from '../../components/page-components/publications/authors';
import CiteBox from '../../components/page-components/publications/cite-box';
import { getPublications } from '../../lib/content';
import { SITE_URL } from '../../lib/site';

function PublicationPage({ pub }) {
  const { title, authors, year, month, container, venue, doi, abstract, links } = pub;
  const publishedIn = container || venue;
  const url = links.published || links.arxiv;
  const path = `/publications/${pub.id}`;
  const description = abstract
    ? abstract.slice(0, 155).replace(/\s+\S*$/, '') + '…'
    : `${title}, a publication by Andrea Poltronieri (${publishedIn}).`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: title,
    name: title,
    url: `${SITE_URL}${path}`,
    author: authors.map(({ given, family }) =>
      family === 'Poltronieri'
        ? { '@id': `${SITE_URL}/#person` }
        : { '@type': 'Person', name: `${given} ${family}` }
    ),
    datePublished: year ? String(year) : undefined,
    isPartOf: publishedIn ? { '@type': 'PublicationIssue', name: publishedIn } : undefined,
    identifier: doi ? `https://doi.org/${doi}` : undefined,
    sameAs: [links.published, links.arxiv].filter(Boolean),
    abstract: abstract || undefined,
    inLanguage: 'en',
  };

  const external = [
    { label: 'PDF', href: links.pdf },
    { label: 'Publisher', href: links.published !== links.pdf ? links.published : null },
    { label: 'arXiv', href: links.arxiv },
    { label: 'Code', href: links.code },
  ].filter((l) => l.href);

  return (
    <>
      <Seo title={title} description={description} path={path} type="article" jsonLd={jsonLd}>
        {/* Highwire Press tags: what Google Scholar reads to index papers. */}
        <meta name="citation_title" content={title} />
        {authors.map(({ given, family }) => (
          <meta key={`${family}${given}`} name="citation_author" content={`${family}, ${given}`} />
        ))}
        {year && (
          <meta
            name="citation_publication_date"
            content={month ? `${year}/${String(month).padStart(2, '0')}` : String(year)}
          />
        )}
        {container && (
          <meta
            name={pub.type === 'article' ? 'citation_journal_title' : 'citation_conference_title'}
            content={container}
          />
        )}
        {pub.volume && <meta name="citation_volume" content={pub.volume} />}
        {doi && <meta name="citation_doi" content={doi} />}
        {url && <meta name="citation_public_url" content={url} />}
        {links.pdf && <meta name="citation_pdf_url" content={links.pdf} />}
        {abstract && <meta name="citation_abstract" content={abstract} />}
      </Seo>

      <DocumentWindow title={pub.id} closeHref="/publications">
        <Link href="/publications">All publications</Link>
        <h1 className="mt-6 text-3xl leading-tight">{title}</h1>
        <p className="mt-4">
          <Authors authors={authors} />
        </p>
        <p className="mt-1">
          {publishedIn}
          {/\b(19|20)\d\d\b/.test(publishedIn || '') ? '' : `, ${year}`}
        </p>
        {external.length > 0 && (
          <ul className="mt-4 list-none flex flex-wrap gap-x-5 gap-y-2">
            {external.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
        {abstract && (
          <>
            <h2 className="mt-10 mb-2 text-lg">Abstract</h2>
            <p className="leading-relaxed">{abstract}</p>
          </>
        )}
        <h2 className="mt-10 mb-3 text-lg">Cite this paper</h2>
        <CiteBox id={pub.id} citations={pub.citations} />
      </DocumentWindow>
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
  return { props: { pub: pub } };
}

export default PublicationPage;
