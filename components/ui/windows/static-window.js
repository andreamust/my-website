import Link from 'next/link';

/**
 * A server-rendered "window" with the same chrome as the draggable ones,
 * used for content that must be indexable (publication/project pages).
 */
function StaticWindow({ title, closeHref = '/', children }) {
  return (
    <article className="w-11/12 lg:w-9/12 xl:w-7/12 mx-auto my-24 shadow-2xl rounded-md">
      <div className="h-8 flex flex-row items-center bg-blackpalette-600 text-whitepalette dark:bg-whitepalette dark:text-blackpalette-900 rounded-t-md px-3 text-sm font-modernMono">
        <span className="flex-auto text-center truncate">{title}</span>
        <Link
          href={closeHref}
          aria-label="Close and go back"
          className="flex-none bg-red-600 h-4 w-4 rounded-2xl hover:scale-110 transition-transform"
        />
      </div>
      <div className="flex flex-col gap-5 p-6 md:p-12 rounded-b-md bg-whitepalette dark:bg-greypalette-600">
        {children}
      </div>
    </article>
  );
}

export default StaticWindow;
