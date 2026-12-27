import { useState } from 'react';

function CopyButton({ text, label, className = '' }) {
  const [status, setStatus] = useState('');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied');
    } catch {
      setStatus('Copy failed');
    }
    setTimeout(() => setStatus(''), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`underline underline-offset-4 decoration-1 text-cerise dark:text-cerise-light ${className}`}
    >
      <span aria-live="polite">{status || label}</span>
    </button>
  );
}

export default CopyButton;
