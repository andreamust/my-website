import { useSyncExternalStore } from 'react';

const KEY = 'dock-magnification';
const EVENT = 'dock-magnification-change';
const DEFAULT = 'Small';

// Size in px of the icon under the pointer. Icons rest at 40.
export const MAGNIFICATION = { Off: 40, Small: 48, Large: 60 };

// Used only when the browser blocks storage.
let fallback = DEFAULT;

function read() {
  try {
    const stored = localStorage.getItem(KEY);
    return stored in MAGNIFICATION ? stored : fallback;
  } catch {
    return fallback;
  }
}

function write(value) {
  fallback = value;
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(callback) {
  window.addEventListener(EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

/** Dock magnification chosen in the Options menu, remembered across visits. */
export default function useMagnification() {
  return [useSyncExternalStore(subscribe, read, () => DEFAULT), write];
}
