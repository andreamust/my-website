function PageTitle({ title, children, wide = false }) {
  return (
    <header className={`mx-auto w-full px-6 pt-10 md:pt-12 pb-6 ${wide ? 'max-w-7xl' : 'max-w-4xl'}`}>
      <h1 className="text-4xl md:text-5xl tracking-tight">{title}</h1>
      {children && <p className="mt-3 max-w-2xl text-blackpalette-600 dark:text-greypalette-600">{children}</p>}
    </header>
  );
}

export default PageTitle;
