import { useState } from 'react';
import CopyButton from './copy-button';

const FORMATS = [
  { key: 'bibtex', label: 'BibTeX', file: 'bib' },
  { key: 'apa', label: 'APA' },
  { key: 'ris', label: 'RIS', file: 'ris' },
];

function CiteBox({ id, citations }) {
  const [format, setFormat] = useState('bibtex');
  const { file, label } = FORMATS.find((f) => f.key === format);
  const text = citations[format];

  return (
    <div className="rounded-md bg-greypalette-600/40 dark:bg-blackpalette-600 p-4">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex gap-1" role="group" aria-label="Citation format">
          {FORMATS.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={format === f.key}
              onClick={() => setFormat(f.key)}
              className={`px-3 py-1 rounded-sm ${
                format === f.key ? 'bg-lime text-blackpalette-900' : 'hover:bg-whitepalette/60 dark:hover:bg-white/10'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="flex gap-4">
          <CopyButton key={format} text={text} label="Copy" />
          {file && (
            <a href={`data:text/plain;charset=utf-8,${encodeURIComponent(text)}`} download={`${id}.${file}`}>
              Download .{file}
            </a>
          )}
        </div>
      </div>
      <pre aria-label={`${label} citation`} className={`mt-4 whitespace-pre-wrap break-words text-sm ${format === 'apa' ? 'font-modern text-base' : 'font-modernMono'}`}>
        {text}
      </pre>
    </div>
  );
}

export default CiteBox;
