import { createContext, useContext } from 'react';

/** Whether the visitor has sounds switched on (menu bar toggle). */
export const SoundContext = createContext(true);
export const useSoundEnabled = () => useContext(SoundContext);
