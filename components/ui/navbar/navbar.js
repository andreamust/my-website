import { useRouter } from 'next/router';
import { useMotionValue } from 'framer-motion';
import DockIcon from './dock-icon';
import useMagnification, { MAGNIFICATION } from '../../utils/use-magnification';

const apps = [
  'Home',
  'Resume',
  'Projects',
  'Publications',
  'Contact',
  'Terminal',
];

function Navbar({ position, terminal, showTerminal }) {
  const { pathname } = useRouter();
  const bottom = position === 'bottom';
  const [magnification] = useMagnification();
  // Pointer position along the dock; Infinity while it is elsewhere.
  const pointer = useMotionValue(Infinity);

  const isActive = (app) => {
    if (app === 'Terminal') return terminal;
    return app === 'Home' ? pathname === '/' : pathname.startsWith(`/${app.toLowerCase()}`);
  };

  return (
    <nav
      aria-label="Main"
      className={`fixed z-50 ${
        bottom
          ? 'bottom-2 inset-x-3 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 short:bottom-1 short:scale-75 short:origin-bottom'
          : 'right-2 top-1/2 -translate-y-1/2 short:scale-75 short:origin-right'
      }`}
    >
      <ul
        onMouseMove={(e) => pointer.set(bottom ? e.clientX : e.clientY)}
        onMouseLeave={() => pointer.set(Infinity)}
        className={`list-none flex rounded-2xl backdrop-blur-md bg-greypalette-600/60 dark:bg-blackpalette-900/60 border border-white/50 dark:border-white/10 ${
          bottom
            ? 'h-16 items-end justify-around md:justify-center md:gap-12 px-3 md:px-10 pb-[11px]'
            : 'w-16 flex-col items-end gap-6 py-7 pr-[11px]'
        }`}
      >
        {apps.map((app) => (
          <DockIcon
            key={app}
            app={app}
            bottom={bottom}
            pointer={pointer}
            peak={MAGNIFICATION[magnification]}
            active={isActive(app)}
            onClick={() => showTerminal(app === 'Terminal' ? !terminal : false)}
          />
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
