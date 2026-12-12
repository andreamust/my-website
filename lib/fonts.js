import localFont from 'next/font/local';

// next/font self-hosts, preloads and sets `font-display: swap` with a
// metric-matched fallback, which removes the layout shift and the
// invisible-text flash the old @font-face declarations caused.
export const grotesk = localFont({
  src: [
    { path: '../public/fonts/space/SpaceGrotesk-Regular.ttf', weight: '400', style: 'normal' },
    { path: '../public/fonts/space/SpaceGrotesk-Medium.ttf', weight: '500', style: 'normal' },
  ],
  variable: '--font-grotesk',
  display: 'swap',
});

export const mono = localFont({
  src: '../public/fonts/space/SpaceMono-Regular.ttf',
  variable: '--font-mono',
  display: 'swap',
  preload: false,
});
