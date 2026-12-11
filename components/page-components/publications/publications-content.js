import Link from 'next/link';
import { MdZoomOutMap } from 'react-icons/md';

function HighlightedCitation({ text, title }) {
  const [before, after = ''] = text.split('Poltronieri, A.');
  const [mid, end = ''] = after.split(title);
  if (!after) return <>{text}</>;
  return (
    <>
      {before}
      <span className="font-modernBold text-blackpalette-900 dark:text-whitepalette underline decoration-wavy decoration-lime decoration-2">
        Poltronieri, A.
      </span>
      {mid}
      <span className="font-modernBold">{title}</span>
      {end}
    </>
  );
}

function PublicationsContent({ publications }) {
  const byYear = publications.reduce((acc, pub) => {
    const y = pub.year || 'Forthcoming';
    (acc[y] = acc[y] || []).push(pub);
    return acc;
  }, {});
  const years = Object.keys(byYear).sort((a, b) => b - a);

  return (
    <div className="flex flex-col items-start gap-10 w-11/12 lg:w-9/12 xl:w-7/12">
      {years.map((year) => (
        <section key={year} className="flex flex-col gap-8 w-full" aria-labelledby={`y-${year}`}>
          <h2 id={`y-${year}`} className="text-2xl self-center font-bold circle-sketch-highlight">
            {year}
          </h2>
          <ol className="list-none flex flex-col gap-8">
            {byYear[year].map((pub) => (
              <li key={pub.id} className="flex flex-row gap-7 items-center">
                <Link
                  href={`/publications/${pub.id}`}
                  aria-label={`Details of “${pub.title}”`}
                  className="flex-none"
                >
                  <MdZoomOutMap aria-hidden="true" className="w-6 h-6 fill-cerise hover:scale-150 transform transition duration-500 ease-in-out" />
                </Link>
                <p className="font-modern">
                  <HighlightedCitation text={pub.citations.apa} title={pub.title} />
                </p>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

export default PublicationsContent;
