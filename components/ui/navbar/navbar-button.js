import Link from 'next/link';
import { GiBookshelf } from 'react-icons/gi';
import { IoSchoolOutline } from 'react-icons/io5';
import {
  RiHome2Line,
  RiCodeSSlashFill,
  RiChat4Line,
  RiTerminalLine,
} from 'react-icons/ri';

const ICONS = {
  Home: RiHome2Line,
  Resume: IoSchoolOutline,
  Projects: RiCodeSSlashFill,
  Publications: GiBookshelf,
  Contact: RiChat4Line,
  Terminal: RiTerminalLine,
};

function NavbarButton({ app, active, terminal, showTerminal }) {
  const Icon = ICONS[app];
  const className = `flex flex-col items-center justify-center gap-1 w-full md:w-24 h-14 rounded-md no-underline text-[11px] sm:text-xs ${
    active
      ? 'bg-lime text-blackpalette-900 dark:text-blackpalette-900'
      : 'text-blackpalette-900 dark:text-whitepalette hover:bg-whitepalette/60 dark:hover:bg-white/10'
  }`;
  const content = (
    <>
      <Icon aria-hidden="true" className="h-6 w-6" />
      {app}
    </>
  );

  if (app === 'Terminal') {
    return (
      <li className="hidden md:block">
        <button type="button" onClick={() => showTerminal(!terminal)} aria-pressed={terminal} className={className}>
          {content}
        </button>
      </li>
    );
  }
  return (
    <li className="flex-1 md:flex-none">
      <Link
        href={app === 'Home' ? '/' : `/${app.toLowerCase()}`}
        onClick={() => showTerminal(false)}
        aria-current={active ? 'page' : undefined}
        className={className}
      >
        {content}
      </Link>
    </li>
  );
}

export default NavbarButton;
