function PageTitle({ title, children, wide = false }) {
  return (
    <header className={`mx-auto w-full px-6 pt-10 pb-6 ${wide ? 'max-w-7xl' : 'max-w-3xl'}`}>
      <h1 className="text-3xl">{title}</h1>
      {children && <p className="mt-2">{children}</p>}
    </header>
  );
}

export default PageTitle;
