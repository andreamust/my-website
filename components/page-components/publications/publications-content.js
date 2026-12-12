import Link from 'next/link';

function HighlightedCitation({ text, title }) {
  const [before, after = ''] = text.split('Poltronieri, A.');
  const [mid, end = ''] = after.split(title);
  if (!after) return <>{text}</>;
  return (
    <>
      {before}
      <span className="font-modernBold text-blackpalette-900 dark:text-whitepalette underline decoration-lime decoration-2 underline-offset-4">
        Poltronieri, A.
      </span>
      {mid}
      <span className="font-modernBold text-blackpalette-900 dark:text-whitepalette group-hover:text-cerise dark:group-hover:text-lime transition-colors">{title}</span>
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
    <div className="mx-auto w-full max-w-4xl px-6 flex flex-col gap-12">
      {years.map((year) => (
        <section key={year} className="grid md:grid-cols-[6rem,1fr] gap-3" aria-labelledby={`y-${year}`}>
          <h2 id={`y-${year}`} className="text-xl md:sticky md:top-6 self-start md:pt-5">
            {year}
          </h2>
          <ol className="list-none border-t border-blackpalette-900/10 dark:border-white/10">
            {byYear[year].map((pub) => (
              <li key={pub.id} className="border-b border-blackpalette-900/10 dark:border-white/10">
                <Link
                  href={`/publications/${pub.id}`}
                  className="group block py-5 no-underline"
                >
                  <p className="leading-relaxed text-blackpalette-600 dark:text-greypalette-600">
                    <HighlightedCitation text={pub.citations.apa} title={pub.title} />
                  </p>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

export default PublicationsContent;
