import { useState } from 'react';

const FORMATS = [
  { key: 'apa', label: 'APA' },
  { key: 'bibtex', label: 'BibTeX' },
  { key: 'ris', label: 'RIS' },
];

const baseBtn = 'text-lg font-bold py-2 px-4 rounded transition-colors duration-200';

function CiteBox({ citations }) {
  const [format, setFormat] = useState('bibtex');
  const [copied, setCopied] = useState('');
  const text = citations[format];

  const copy = () =>
    navigator.clipboard.writeText(text).then(
      () => setCopied('Copied!'),
      () => setCopied('Failed to copy')
    );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="flex flex-row gap-3 flex-wrap" role="tablist" aria-label="Citation format">
          {FORMATS.map(({ key, label }) => (
            <button
              key={key}
              role="tab"
              aria-selected={format === key}
              className={`${baseBtn} ${
                format === key
                  ? 'bg-cerise text-whitepalette'
                  : 'bg-lime text-blackpalette-900 hover:bg-cerise hover:text-whitepalette'
              }`}
              onClick={() => {
                setFormat(key);
                setCopied('');
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          className={`${baseBtn} bg-greypalette-600 dark:bg-whitepalette hover:bg-lime dark:text-blackpalette-900`}
          onClick={copy}
        >
          {copied || 'Copy'}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-words text-sm font-modernMono bg-greypalette-400 dark:bg-blackpalette-900 dark:text-greypalette-400 p-4 rounded">
        {text}
      </pre>
    </div>
  );
}

export default CiteBox;
