import Link from 'next/link';
import { useRouter } from 'next/router';
import TopBarElements from './topbar-elements';

const APP_NAMES = {
  '/': 'Home',
  '/resume': 'Resume',
  '/projects': 'Projects',
  '/publications': 'Publications',
  '/contact': 'Contact',
};

function TopBar(props) {
  const { pathname } = useRouter();
  const section = '/' + (pathname.split('/')[1] || '');
  const appName = APP_NAMES[section] || 'Finder';

  return (
    <header className="absolute inset-x-0 top-0 h-12 md:h-9 z-50 flex items-center bg-blackpalette-900/90 backdrop-blur-xl border-b border-white/10 text-whitepalette">
      <Link
        href="/"
        aria-label="Andrea Poltronieri — home"
        className="ml-4 no-underline hover:font-normal font-modernBold text-lime text-sm tracking-tight"
      >
        AP<span className="text-cerise">.</span>
      </Link>
      <span className="hidden md:inline ml-4 text-sm font-modernBold">{appName}</span>
      <div className="flex-1">
        <TopBarElements
          navPosition={props.navPosition}
          navPositionHandler={props.navPositionHandler}
          soundHandler={props.soundHandler}
          soundState={props.soundState}
        />
      </div>
    </header>
  );
}

export default TopBar;
