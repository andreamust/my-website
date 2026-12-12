import ReactMarkdown from 'react-markdown';

function ResumeEntry({ entry }) {
  const { title, company, yearStart, yearEnd, content } = entry;
  const end = yearEnd === 'present' ? 'present' : yearEnd;
  return (
    <article>
      <p className="text-sm tabular-nums text-blackpalette-600 dark:text-greypalette-600">
        {yearStart === yearEnd ? yearStart : `${yearStart} – ${end}`}
      </p>
      <h2 className="mt-1 text-2xl leading-snug tracking-tight">{title}</h2>
      <p className="mt-1 text-blackpalette-600 dark:text-greypalette-600">{company}</p>
      <div className="mt-4 max-w-prose flex flex-col gap-3 leading-relaxed [&_ul]:list-outside [&_ul]:pl-5 [&_li]:pl-1">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </article>
  );
}

export default ResumeEntry;
