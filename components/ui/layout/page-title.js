/** Title bar of the open app, right under the menu bar. `children` sits at its right end. */
function PageTitle({ title, children }) {
  return (
    <header className="sticky top-0 z-20 flex items-baseline justify-between gap-4 px-5 md:px-9 pt-3 pb-4 bg-greypalette-600 dark:bg-blackpalette-900">
      <h1 className="font-modernMono font-normal text-[clamp(1.4rem,7.4vw,1.875rem)] md:text-4xl dark:text-lime">{title}</h1>
      {children}
    </header>
  );
}

/** Link or button style for the right end of the title bar. */
export const titleAction =
  'flex-none text-sm md:text-base underline underline-offset-4 decoration-1 text-blackpalette-900 dark:text-whitepalette';

export default PageTitle;
