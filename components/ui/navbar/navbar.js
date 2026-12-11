import { useRouter } from 'next/router';
import NavbarButton from './navbar-button';

const apps = [
  'Home',
  'Resume',
  'Projects',
  'Publications',
  'Contact',
  'Terminal',
];

function Navbar(props) {
  const { pathname } = useRouter();
  const isActive = (app) =>
    app === 'Home' ? pathname === '/' : pathname.startsWith(`/${app.toLowerCase()}`);
  return (
    <nav
      aria-label="Main"
      className={
        'sticky inset-0 z-50 pb-2 ' +
        (props.position === 'bottom'
          ? 'row-start-5 col-start-1 col-end-13 mx-3 md:mx-0 md:col-start-2 md:col-end-12 lg:col-start-3 lg:col-end-11 xl:col-start-4 xl:col-end-10 h-16 self-end md:pl-14 md:pr-14'
          : 'flex-col col-start-12 row-start-2 row-end-5 w-16 mr-3 justify-self-end')
      }
    >
      <ul
        className={
          'list-none bg-whitepalette/50 dark:bg-blackpalette-900/50 border border-white/40 dark:border-white/10 shadow-[0_10px_40px_-10px_rgba(12,14,7,0.45)] justify-around items-center rounded-2xl h-full w-full backdrop-blur-xl ' +
          (props.position === 'bottom' ? 'flex flex-row' : 'flex flex-col')
        }
      >
        {apps.map((app, index) => {
          return (
            <NavbarButton
              key={index}
              app={app}
              index={index}
              navPosition={props.position}
              terminal={props.terminal}
              showTerminal={props.showTerminal}
              active={isActive(app)}
            />
          );
        })}
      </ul>
    </nav>
  );
}

export default Navbar;
