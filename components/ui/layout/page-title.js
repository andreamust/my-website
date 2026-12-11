import Link from 'next/link';

/** Page header styled as the title bar of the current "app" window. */
function PageTitle({ title }) {
  return (
    <div className="absolute z-10 w-screen bg-whitepalette/70 dark:bg-blackpalette-900/70 backdrop-blur-xl border-b border-blackpalette-900/10 dark:border-white/10">
      <div className="flex items-center gap-4 pl-6 md:pl-9 pr-6 pt-3 pb-3">
        <span className="hidden sm:flex gap-1.5">
          <Link href="/" aria-label="Close and go home" className="h-3 w-3 rounded-full bg-red-500 hover:brightness-110" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-lime" aria-hidden="true" />
        </span>
        <h1 className="font-modernMono text-3xl md:text-4xl dark:text-lime">
          <span className="text-cerise" aria-hidden="true">~/</span>
          {title.toLowerCase()}
        </h1>
      </div>
    </div>
  );
}

export default PageTitle;
