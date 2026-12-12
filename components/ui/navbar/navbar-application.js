import { GiBookshelf } from 'react-icons/gi';
import { IoSchoolOutline } from 'react-icons/io5';
import {
  RiHome2Line,
  RiCodeSSlashFill,
  RiChat4Line,
  RiTerminalLine,
} from 'react-icons/ri';
import { useState } from 'react';
import { motion } from 'framer-motion';

const IconNames = {
  Terminal: RiTerminalLine,
  Home: RiHome2Line,
  Resume: IoSchoolOutline,
  Projects: RiCodeSSlashFill,
  Publications: GiBookshelf,
  Contact: RiChat4Line,
};

function NavApp(props) {
  const [viewBaloon, setViewBaloon] = useState(false);
  const Icon = IconNames[props.appName];
  return (
    <div
      className={
        'relative flex gap-5 flex-none w-7 h-7 items-center ' +
        (props.navPosition === 'bottom'
          ? 'flex-col place-content-end'
          : 'flex-row place-content-end')
      }
    >
      <div
        className={`${
          viewBaloon === props.appIndex ? 'md:visible invisible' : 'invisible'
        } ${
          props.navPosition === 'bottom'
            ? 'flex-none flex order-first min-w-[5vw] h-8 bg-blackpalette-900 dark:bg-whitepalette px-3 rounded-md text-center place-content-center duration-155 justify-center items-center text-sm text-whitepalette dark:text-blackpalette-900'
            : 'flex-none flex order-first min-w-[5vw] h-8 bg-blackpalette-900 dark:bg-whitepalette px-3 rounded-md text-center place-content-center duration-155 justify-center items-center text-sm text-whitepalette dark:text-blackpalette-900'
        } `}
      >
        <div
          className={
            props.navPosition === 'bottom'
              ? 'absolute w-0 h-0 border-t-blackpalette-900 dark:border-t-whitepalette border-[6px] border-transparent bottom-[130%] text-blackpalette-900'
              : 'absolute w-0 h-0 border-l-blackpalette-900 dark:border-l-whitepalette border-[6px] border-transparent right-[120%] text-blackpalette-900'
          }
        />
        {props.appName}
      </div>
      <motion.div
        className="flex-none order-last w-full h-full"
        initial={{ scale: 1 }}
        whileHover={{
          y: props.navPosition === 'bottom' ? -3 : 0,
          transition: { duration: 0.15, ease: 'easeOut' },
        }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon
          aria-hidden="true"
          className="w-full h-full cursor-pointer text-blackpalette-900 dark:text-whitepalette"
          onMouseEnter={() => {
            setViewBaloon(props.appIndex);
          }}
          onMouseLeave={() => {
            setViewBaloon(false);
          }}
        />
      </motion.div>
      <span
        aria-hidden="true"
        className={`absolute ${
          props.navPosition === 'bottom' ? '-bottom-2 left-1/2 -translate-x-1/2' : '-right-2 top-1/2 -translate-y-1/2'
        } h-1 w-1 rounded-full bg-cerise dark:bg-lime transition-opacity ${props.active ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}

export default NavApp;
