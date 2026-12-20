/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0B0B',
        void: '#000000',
        footer: '#040404',
        graphite: '#151515',
        elevated: '#1C1C1C',
        hairline: '#282828',
        hairlineLight: '#3A3A3A',
        ash: '#F2F2F2',
        ashMuted: '#9A9A9A',
        ashDim: '#6B6B6B',
        oxide: '#C92A2A',
      },
      fontFamily: {
        display: ['"Saira"', '"Jura"', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.13em',
        wideEditorial: '0.2em',
        ultraEditorial: '0.28em',
      },
      borderRadius: {
        none: '0px',
      },
      maxWidth: {
        atelier: '1440px',
      },
    },
  },
  plugins: [],
};
