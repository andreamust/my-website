import Link from 'next/link';
import TopBarElements from './topbar-elements';

function TopBar(props) {
  return (
    <header className="absolute inset-x-0 top-0 h-12 md:h-9 z-50 flex items-center bg-blackpalette-600 dark:bg-blackpalette-900 text-whitepalette">
      <Link
        href="/"
        className="ml-4 no-underline font-modernBold text-sm text-whitepalette dark:text-whitepalette whitespace-nowrap"
      >
        Andrea Poltronieri
      </Link>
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
