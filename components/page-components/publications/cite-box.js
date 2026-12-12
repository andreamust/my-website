import { useState } from 'react';

const FORMATS = [
  { key: 'apa', label: 'APA' },
  { key: 'bibtex', label: 'BibTeX' },
  { key: 'ris', label: 'RIS' },
];

const baseBtn = 'text-sm font-modernMono py-1.5 px-3 rounded-md border transition-colors duration-200';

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
                  ? 'bg-blackpalette-900 border-blackpalette-900 text-whitepalette dark:bg-lime dark:border-lime dark:text-blackpalette-900'
                  : 'border-blackpalette-900/20 dark:border-white/20 hover:border-cerise dark:hover:border-lime'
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
          className={`${baseBtn} border-blackpalette-900/20 dark:border-white/20 hover:border-cerise dark:hover:border-lime`}
          onClick={copy}
        >
          {copied || 'Copy'}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-words text-sm font-modernMono bg-blackpalette-900/5 dark:bg-white/5 p-4 rounded">
        {text}
      </pre>
    </div>
  );
}

export default CiteBox;
