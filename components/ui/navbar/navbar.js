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
  const bottom = props.position === 'bottom';
  return (
    <nav
      aria-label="Main"
      className={
        'sticky z-50 ' +
        (bottom
          ? 'row-start-5 col-start-1 col-end-13 self-end justify-self-stretch md:justify-self-center md:mb-3'
          : 'col-start-11 col-end-13 row-start-1 row-end-6 self-center justify-self-end mr-3')
      }
    >
      <ul
        className={`list-none flex gap-1 p-1 bg-greypalette-600 dark:bg-blackpalette-600 md:rounded-lg ${
          bottom ? 'flex-row' : 'flex-col'
        }`}
      >
        {apps.map((app) => (
          <NavbarButton
            key={app}
            app={app}
            terminal={props.terminal}
            showTerminal={props.showTerminal}
            active={isActive(app)}
          />
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
