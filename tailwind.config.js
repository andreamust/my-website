module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      screens: {
        // Large windows that also have the height for the big homepage.
        tall: { raw: '(min-width: 1024px) and (min-height: 820px)' },
        // Large monitors.
        huge: { raw: '(min-width: 1700px) and (min-height: 940px)' },
        // Phones held sideways.
        short: { raw: '(max-height: 480px)' },
      },
      backdropBlur: {
        xs: '2px',
      },
      fontFamily: {
        modern: ['var(--font-grotesk)', 'system-ui', 'sans-serif'],
        modernBold: ['var(--font-grotesk)', 'system-ui', 'sans-serif'],
        modernMono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        // PALETTE
        blackpalette: {
          100: '#FDFDFD',
          400: '#E5E5E5',
          600: '#363A3C',
          900: '#0C0E07',
        },
        lime: '#B5F514',
        ink: '#26292B',
        paper: '#FFFDFD',
        'cerise-light': '#EC6BD3',
        cerise: '#C92CAC',
        greypalette: {
          100: '#FDFDFD',
          400: '#E5E5E5',
          600: '#CBD2D0',
        },
        whitepalette: '#FFFDFD',
      },
    },
  },
  plugins: [],
};
