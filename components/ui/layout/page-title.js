/** Title bar of the open app, right under the menu bar. */
function PageTitle({ title }) {
  return (
    <header className="sticky top-0 z-20 bg-greypalette-600 dark:bg-blackpalette-900">
      <h1 className="font-modernMono font-normal text-3xl md:text-4xl dark:text-lime pl-5 md:pl-9 pt-3 pb-4">
        {title}
      </h1>
    </header>
  );
}

export default PageTitle;
