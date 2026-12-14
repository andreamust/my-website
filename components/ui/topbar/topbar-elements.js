import { BiVolumeFull, BiVolumeMute } from 'react-icons/bi';
import Dropdown from './dropdown';
import ThemeChanger from './theme-changer';
import { BsReverseLayoutSidebarInsetReverse } from 'react-icons/bs';
import { playSound } from '../../utils/sound';
import useMagnification, { MAGNIFICATION } from '../../utils/use-magnification';

function TopBarElements(props) {
  const [magnification, setMagnification] = useMagnification();
  let navPositionSwitch = props.navPosition === 'bottom' ? 'top' : 'bottom';
  let SoundIcon = props.soundState ? BiVolumeFull : BiVolumeMute;

  const playOn = () => playSound('lamp_on.mp3');
  const playOff = () => playSound('lamp_off.mp3');
  const playMove = () => playSound('move.flac');
  const playSun = () => playSound('sun.flac');

  return (
    <div className="flex flex-col h-max content-center z-50 text-whitepalette text-sm">
      <div className="flex flex-row items-center ml-1 mr-4 justify-end md:justify-between z-50">
        <div className="hidden md:block pl-3">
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
              ...Object.keys(MAGNIFICATION).map((name, i) => ({
                name,
                [i === 0 ? 'section' : 'group']: 'Dock magnification',
                checked: name === magnification,
                handler: setMagnification,
                state: name,
              })),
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
        <div className="flex flex-row items-center gap-4">
          <button
            onClick={() => {
              props.soundHandler(!props.soundState);
              props.soundState ? playOn() : playOff();
            }}
            aria-label="Toggle sound"
          >
            <SoundIcon className="h-7 w-7 md:h-5 md:w-5" />
          </button>
          <button
            onClick={() => {
              props.navPositionHandler(navPositionSwitch);
              props.soundState ? playMove() : '';
            }}
            aria-label="Change navbar position"
          >
            <BsReverseLayoutSidebarInsetReverse
              className={`h-7 w-7 md:h-5 md:w-5 md:inline hidden ${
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
    </div>
  );
}

export default TopBarElements;
