import WindowFrame from './window-frame';

/** Detail pages (publication / project) rendered as an open window. */
function StaticWindow({ title, closeHref = '/', children }) {
  return (
    <div className="w-11/12 lg:w-9/12 xl:w-7/12 mx-auto mt-10 mb-32">
      <WindowFrame
        as="article"
        title={title}
        closeHref={closeHref}
        bodyClassName="flex flex-col gap-5 p-6 md:p-12"
      >
        {children}
      </WindowFrame>
    </div>
  );
}

export default StaticWindow;
