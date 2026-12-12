import Link from 'next/link';
import Authors from './authors';
import CopyButton from './copy-button';

function Publication({ pub }) {
  const { pdf, arxiv, published, code } = pub.links;
  return (
    <li>
      <h3 className="text-lg leading-snug">
        <Link
          href={`/publications/${pub.id}`}
          className="no-underline hover:underline text-blackpalette-900 dark:text-whitepalette"
        >
          {pub.title}
        </Link>
      </h3>
      <p className="mt-1">
        <Authors authors={pub.authors} />
      </p>
      <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
        <span>{pub.venue}</span>
        {(pdf || arxiv || published) && (
          <a href={pdf || arxiv || published} target="_blank" rel="noopener noreferrer" aria-label={`Read ${pub.title}`}>
            {pdf ? 'PDF' : 'Paper'}
          </a>
        )}
        {code && (
          <a href={code} target="_blank" rel="noopener noreferrer" aria-label={`Code for ${pub.title}`}>
            Code
          </a>
        )}
        <CopyButton text={pub.bibtex} label="Copy BibTeX" />
      </p>
    </li>
  );
}

function PublicationsContent({ publications }) {
  const years = [...new Set(publications.map((p) => p.year))];

  return (
    <div className="mx-auto w-full max-w-3xl px-6 pt-10 pb-32 flex flex-col gap-12">
      {years.map((year) => (
        <section key={year} aria-labelledby={`y-${year}`}>
          <h2 id={`y-${year}`} className="mb-5">
            <span className="inline-block bg-lime text-blackpalette-900 px-2 rounded-sm">{year}</span>
          </h2>
          <ol className="list-none flex flex-col gap-7">
            {publications.filter((p) => p.year === year).map((pub) => (
              <Publication key={pub.id} pub={pub} />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

export default PublicationsContent;
