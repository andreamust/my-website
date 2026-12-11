import { motion } from 'framer-motion';
import { BiVolumeFull, BiVolumeMute } from 'react-icons/bi';
import Dropdown from './dropdown';
import ThemeChanger from './theme-changer';
import { BsReverseLayoutSidebarInsetReverse } from 'react-icons/bs';
import { playSound } from '../../utils/sound';

function TopBarElements(props) {
  let navPositionSwitch = props.navPosition === 'bottom' ? 'top' : 'bottom';
  let SoundIcon = props.soundState ? BiVolumeFull : BiVolumeMute;

  const playOn = () => playSound('lamp_on.mp3');
  const playOff = () => playSound('lamp_off.mp3');
  const playMove = () => playSound('move.flac');
  const playSun = () => playSound('sun.flac');

  return (
    <motion.div className="flex flex-col h-max content-center z-50 text-whitepalette">
      <div className=" flex flex-row ml-3 mr-5 justify-between z-50">
        <div className="invisible md:visible flex-row gap-3 justify-center pl-3 ">
          <Dropdown
            dropdownElements={[
              {
                name: 'Change Nav Position',
                handler: props.navPositionHandler,
                state: navPositionSwitch,
              },
              {
                name: `Sound ${props.soundState ? 'Off' : 'On'}`,
                handler: props.soundHandler,
                state: !props.soundState,
              },
            ]}
          >
            Options
          </Dropdown>
          <Dropdown
            dropdownElements={[
              { name: 'Curriculum', link: '/cv/CV-Andrea_Poltronieri.pdf' },
            ]}
          >
            Download
          </Dropdown>
        </div>
        <div className="flex flex-row gap-4">
          <button
            onClick={() => {
              props.soundHandler(!props.soundState);
              props.soundState ? playOn() : playOff();
            }}
            aria-label="Toggle sound"
          >
            <SoundIcon className="h-8 w-8 md:h-6 md:w-6" />
          </button>
          <button
            onClick={() => {
              props.navPositionHandler(navPositionSwitch);
              props.soundState ? playMove() : '';
            }}
            aria-label="Change navbar position"
          >
            <BsReverseLayoutSidebarInsetReverse
              className={`h-8 w-8 md:h-6 md:w-6 md:inline hidden ${
                navPositionSwitch === 'bottom'
                  ? ''
                  : 'rotate-90 transition-shadow'
              }`}
            />
          </button>
          <button
            onClick={() => {
              props.soundState ? playSun() : '';
            }}
            aria-label="Change theme"
          >
            <ThemeChanger />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default TopBarElements;
