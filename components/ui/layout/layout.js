import dynamic from 'next/dynamic';
import { Fragment, useState } from 'react';
import Navbar from '../navbar/navbar';
import TopBar from '../topbar/topbar';
import { SoundContext } from '../../utils/sound-context';

// The terminal (react-terminal + window chrome) is only downloaded when the
// visitor actually opens it.
const Terminal = dynamic(() => import('../windows/terminal/terminal'), {
  ssr: false,
});

function Layout(props) {
  const [navPosition, setNavPosition] = useState('bottom');
  const [terminal, showTerminal] = useState(false);
  const [sound, setSound] = useState(true);

  return (
    <Fragment>
      <a href="#content" className="sr-only sr-only-focusable">
        Skip to content
      </a>
      <TopBar
        navPosition={navPosition}
        navPositionHandler={setNavPosition}
        soundState={sound}
        soundHandler={setSound}
      />
      {terminal && <Terminal terminal={terminal} showTerminal={showTerminal} />}
      <SoundContext.Provider value={sound}>
        <main id="content">{props.children}</main>
      </SoundContext.Provider>
      <Navbar
        position={navPosition}
        terminal={terminal}
        showTerminal={showTerminal}
      />
    </Fragment>
  );
}

export default Layout;
