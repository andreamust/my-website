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
          ? 'row-start-5 col-start-1 col-end-13 h-16 self-end justify-self-stretch md:justify-self-center mx-3 md:mx-0'
          : 'flex-col col-start-12 row-start-2 row-end-5 w-16 mr-3 justify-self-end')
      }
    >
      <ul
        className={
          'list-none bg-white/80 dark:bg-[#1B1E1A]/80 border border-blackpalette-900/10 dark:border-white/10 shadow-[0_8px_30px_-12px_rgba(12,14,7,0.35)] justify-around items-center rounded-2xl h-full w-full backdrop-blur-xl ' +
          (props.position === 'bottom' ? 'flex flex-row md:gap-7 md:px-7' : 'flex flex-col')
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
