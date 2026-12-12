import Link from 'next/link';
import { motion } from 'framer-motion';
import NavApp from './navbar-application';

function NavbarButton(props) {
  const targetPage = props.app === 'Home' ? '/' : `/${props.app.toLowerCase()}`;

  if (props.app === 'Terminal') {
    return (
      <motion.li
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="md:flex flex-col flex-none w-10 h-10 items-center justify-center hidden text-blackpalette-900"
      >
        <button
          onClick={() => props.showTerminal(!props.terminal)}
          aria-label="Open terminal"
        >
          <NavApp
            appName={props.app}
            appIndex={props.index}
            navPosition={props.navPosition}
            key={`app${props.index}`}
          />
        </button>
      </motion.li>
    );
  } else {
    return (
      <motion.li
        onClick={() => props.showTerminal(false)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col flex-none w-10 h-10 items-center justify-center text-blackpalette-900"
      >
        <Link
          href={targetPage}
          aria-label={props.app}
          aria-current={props.active ? 'page' : undefined}
          className="no-underline hover:font-normal text-inherit"
        >
          <NavApp
            appName={props.app}
            appIndex={props.index}
            navPosition={props.navPosition}
            active={props.active}
          />
        </Link>
      </motion.li>
    );
  }
}

export default NavbarButton;
