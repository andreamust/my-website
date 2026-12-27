import { Fragment } from 'react';
import { Menu, Transition } from '@headlessui/react';

/**
 * Menu of the top bar. Elements are `{ name, handler, state }` or
 * `{ name, link }`. Add `checked` for a choice, and `section` to the first
 * element of a group to print a heading above it.
 */
function Dropdown({ dropdownElements, children }) {
  const select = ({ link, handler, state }) => {
    if (link) window.location.assign(link);
    else handler?.(state);
  };

  return (
    <Menu as="div" className="relative inline-block text-left z-50">
      <Menu.Button className="inline-flex justify-center w-full rounded-md px-3 py-1 text-sm hover:bg-white/10 data-[open]:bg-white/20 text-whitepalette">
        {children}
      </Menu.Button>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="origin-top-left absolute left-0 mt-1 w-56 p-1 rounded-md shadow-lg bg-blackpalette-600 dark:bg-blackpalette-900 z-50 focus:outline-none">
          {dropdownElements.map((element) => (
            <Fragment key={element.name}>
              {element.section && (
                <p className="mt-1 pt-2 px-3 pb-1 border-t border-white/20 text-sm text-whitepalette/70 dark:text-whitepalette/70">
                  {element.section}
                </p>
              )}
              <Menu.Item>
                {({ active }) => (
                  <button
                    type="button"
                    onClick={() => select(element)}
                    aria-label={element.section || element.group ? `${element.section || element.group}: ${element.name}${element.checked ? ', selected' : ''}` : undefined}
                    className={`flex w-full justify-between text-left rounded-md px-3 py-1.5 text-sm ${
                      active ? 'bg-lime text-blackpalette-900' : 'text-whitepalette'
                    }`}
                  >
                    {element.name}
                    {element.checked && <span aria-hidden="true">✓</span>}
                  </button>
                )}
              </Menu.Item>
            </Fragment>
          ))}
        </Menu.Items>
      </Transition>
    </Menu>
  );
}

export default Dropdown;
