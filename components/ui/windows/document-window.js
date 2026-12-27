import { useState } from 'react';
import { useRouter } from 'next/router';
import WindowControls from './window-controls';

/** A paper or a project, opened in its own window. */
function DocumentWindow({ title, closeHref, children }) {
  const [wide, setWide] = useState(false);
  const router = useRouter();

  return (
    <div className="px-3 sm:px-6 pt-6 md:pt-10 pb-32">
      <article
        className={`window-open mx-auto w-full rounded-xl overflow-hidden bg-whitepalette dark:bg-ink border border-black/10 dark:border-black/50 shadow-2xl transition-[max-width] duration-200 ${
          wide ? 'max-w-7xl' : 'max-w-4xl'
        }`}
      >
        <div
          className="h-9 px-3.5 grid grid-cols-[3rem,1fr,3rem] items-center bg-blackpalette-600 dark:bg-blackpalette-900 text-whitepalette"
          onDoubleClick={() => setWide(!wide)}
        >
          <WindowControls onClose={() => router.push(closeHref)} onResize={() => setWide(!wide)} />
          <span className="text-center text-sm truncate">{title}</span>
        </div>
        <div className="px-5 py-8 sm:px-10 sm:py-10">{children}</div>
      </article>
    </div>
  );
}

export default DocumentWindow;
