import Link from 'next/link';

/**
 * Static window chrome (traffic lights + path title) shared by the home
 * widgets, page headers and detail pages. Purely presentational and
 * server-rendered, so everything inside it stays indexable.
 */
function WindowFrame({ title, closeHref, children, className = '', bodyClassName = '', as: Tag = 'section' }) {
  return (
    <Tag
      className={`w-full rounded-xl overflow-hidden border border-blackpalette-900/10 dark:border-white/10 bg-whitepalette/80 dark:bg-blackpalette-900/70 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(12,14,7,0.35)] ${className}`}
    >
      <div className="h-9 flex items-center gap-2 px-3 border-b border-blackpalette-900/10 dark:border-white/10 bg-greypalette-400/60 dark:bg-blackpalette-600/60">
        <span className="flex gap-1.5" aria-hidden={!closeHref}>
          {closeHref ? (
            <Link href={closeHref} aria-label="Close window" className="h-3 w-3 rounded-full bg-red-500 hover:brightness-110" />
          ) : (
            <span className="h-3 w-3 rounded-full bg-red-500" />
          )}
          <span className="h-3 w-3 rounded-full bg-yellow-400" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-lime" aria-hidden="true" />
        </span>
        <span className="flex-1 text-center font-modernMono text-xs text-blackpalette-600 dark:text-greypalette-600 truncate pr-12">
          {title}
        </span>
      </div>
      <div className={bodyClassName}>{children}</div>
    </Tag>
  );
}

export default WindowFrame;
