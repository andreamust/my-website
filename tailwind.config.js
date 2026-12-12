module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // Space Grotesk Medium carries all emphasis.
      fontWeight: { bold: '500' },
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
        ink: '#131512',
        paper: '#FAFAF7',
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
