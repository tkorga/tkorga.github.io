import type { Config } from 'tailwindcss';

// Design tokens. One warm neutral family, nothing else.
// The CSS variables live in src/app/globals.css so canvas code can read them too.
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'rgb(var(--paper) / <alpha-value>)', // page background
        ink: 'rgb(var(--ink) / <alpha-value>)', // primary text
        graphite: 'rgb(var(--graphite) / <alpha-value>)', // secondary text
        stone: 'rgb(var(--stone) / <alpha-value>)', // tertiary text, labels
        hairline: 'rgb(var(--hairline) / <alpha-value>)', // rules and borders
        shade: 'rgb(var(--shade) / <alpha-value>)', // quiet fills
        accent: 'rgb(var(--accent) / <alpha-value>)', // contact form only
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: { frame: '1320px' },
      letterSpacing: { label: '0.14em' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
export default config;
