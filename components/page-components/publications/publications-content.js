import Link from 'next/link';
import Authors from './authors';
import CopyButton from './copy-button';
import SketchCircle from '../../ui/sketch-circle';

function Publication({ pub }) {
  const { pdf, arxiv, published, code } = pub.links;
  return (
    <li>
      <h3 className="text-xl leading-snug">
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
    <div className="mx-auto w-full max-w-5xl px-6 pt-10 pb-32 flex flex-col gap-16">
      {years.map((year) => (
        <section key={year} aria-labelledby={`y-${year}`} className="md:grid md:grid-cols-[11rem,1fr] md:gap-8">
          {/* The year stays in view while its papers scroll by. */}
          <h2 id={`y-${year}`} className="relative self-start w-max mb-8 ml-3 md:sticky md:top-28 md:mt-1 text-4xl leading-none">
            {year}
            <SketchCircle width={150} height={64} className="-inset-x-4 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)]" />
          </h2>
          <ol className="list-none flex flex-col gap-9">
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
