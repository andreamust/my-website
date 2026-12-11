import { Fragment, useState } from 'react';
import { Menu, Transition } from '@headlessui/react';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

function Dropdown(props) {
  const dropdownElements = props.dropdownElements;
  const [isOpen, setIsOpen] = useState(false);

  const handleItemClick = (element) => {
    setIsOpen(false);
    if (element.link) {
      // If a link is provided, navigate to it
      window.location.assign(element.link);
    } else if (element.handler) {
      // If a handler function is provided, call it
      element.handler(element.state);
    }
  };

  return (
    <Menu as="div" className="relative inline-block text-left z-50">
      <div>
        <Menu.Button
          className="inline-flex justify-center w-full rounded-md px-3 py-1 text-sm hover:bg-white/10 data-[open]:bg-white/20 text-whitepalette"
          onClick={() => setIsOpen(!isOpen)}
        >
          {props.children}
        </Menu.Button>
      </div>

      <Transition
        as={Fragment}
        show={isOpen}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="origin-top-left absolute left-0 mt-1 w-56 p-1 rounded-lg shadow-xl border border-white/10 bg-blackpalette-900/90 backdrop-blur-xl z-50">
          {dropdownElements &&
            dropdownElements.map((element) => (
              <Menu.Item key={element.name}>
                {({ active }) => (
                  <button
                    onClick={() => handleItemClick(element)}
                    className={classNames(
                      active
                        ? 'bg-lime text-blackpalette-900'
                        : 'text-whitepalette',
                      'block w-full text-left rounded-md px-3 py-1.5 text-sm'
                    )}
                  >
                    {element.name}
                  </button>
                )}
              </Menu.Item>
            ))}
        </Menu.Items>
      </Transition>
    </Menu>
  );
}

export default Dropdown;
