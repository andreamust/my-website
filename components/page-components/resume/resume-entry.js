import ReactMarkdown from 'react-markdown';

/** `children` goes between the heading and the description. */
function ResumeEntry({ entry, children }) {
  const { title, company, yearStart, yearEnd, dates, content } = entry;
  return (
    <article>
      <p className="font-modernMono text-sm">
        {dates || (yearStart === yearEnd ? yearStart : `${yearStart} – ${yearEnd}`)}
      </p>
      <h2 className="mt-1 text-2xl leading-tight">{title}</h2>
      <p className="mt-1">{company}</p>
      {children}
      <div className="mt-5 max-w-prose flex flex-col gap-3 leading-relaxed [&_ul]:list-outside [&_ul]:pl-5 [&_li]:pl-1">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </article>
  );
}

export default ResumeEntry;
