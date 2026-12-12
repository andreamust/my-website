import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion';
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

const BASE = 40; // resting size of an icon, in px
const PEAK = 64; // size right under the pointer
const REACH = 150; // distance at which the effect fades out

/**
 * One dock app. Like in macOS, it grows with the distance to the pointer, so
 * the neighbours of the hovered icon grow a little too.
 */
function DockIcon({ app, bottom, pointer, active, onClick }) {
  const slot = useRef(null);
  const [label, setLabel] = useState(false);
  const still = useReducedMotion();
  const Icon = ICONS[app];

  const target = useTransform(pointer, (p) => {
    const box = slot.current?.getBoundingClientRect();
    if (still || !box || !Number.isFinite(p)) return BASE;
    const centre = bottom ? box.left + box.width / 2 : box.top + box.height / 2;
    const d = Math.min(Math.abs(p - centre) / REACH, 1);
    return BASE + (PEAK - BASE) * Math.cos((d * Math.PI) / 2) ** 2;
  });
  const size = useSpring(target, { stiffness: 380, damping: 28, mass: 0.3 });

  const content = (
    <>
      <Icon aria-hidden="true" className="h-full w-full" />
      <span
        aria-hidden="true"
        className={`hidden md:block absolute pointer-events-none whitespace-nowrap rounded-lg px-3 py-1 text-sm bg-greypalette-600 dark:bg-lime text-blackpalette-900 shadow-md transition-opacity duration-100 ${
          label ? 'opacity-100' : 'opacity-0'
        } ${bottom ? 'bottom-full mb-4 left-1/2 -translate-x-1/2' : 'right-full mr-5 top-1/2 -translate-y-1/2'}`}
      >
        {app}
        <span
          className={`absolute h-2.5 w-2.5 rotate-45 bg-greypalette-600 dark:bg-lime ${
            bottom ? 'left-1/2 -ml-[5px] -bottom-[5px]' : 'top-1/2 -mt-[5px] -right-[5px]'
          }`}
        />
      </span>
    </>
  );

  const shared = {
    'aria-label': app,
    onMouseEnter: () => setLabel(true),
    onMouseLeave: () => setLabel(false),
    onFocus: (e) => setLabel(e.currentTarget.matches(':focus-visible')),
    onBlur: () => setLabel(false),
    onClick,
    className: 'relative block h-full w-full no-underline text-blackpalette-900 dark:text-whitepalette rounded-md',
  };

  return (
    <motion.li
      ref={slot}
      style={{ width: size, height: size }}
      whileTap={still ? undefined : { scale: 0.92 }}
      className={`relative flex-none ${app === 'Terminal' ? 'hidden md:block' : ''}`}
    >
      {app === 'Terminal' ? (
        <button type="button" aria-pressed={active} {...shared}>
          {content}
        </button>
      ) : (
        <Link href={app === 'Home' ? '/' : `/${app.toLowerCase()}`} aria-current={active ? 'page' : undefined} {...shared}>
          {content}
        </Link>
      )}
      {active && (
        <span
          aria-hidden="true"
          className={`absolute h-1 w-1 rounded-full bg-blackpalette-900 dark:bg-whitepalette ${
            bottom ? 'left-1/2 -ml-0.5 -bottom-2' : 'top-1/2 -mt-0.5 -right-2'
          }`}
        />
      )}
    </motion.li>
  );
}

export default DockIcon;
