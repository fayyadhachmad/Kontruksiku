import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        'on-primary': '#ffffff',
        secondary: '#565e71',
        'on-secondary': '#ffffff',
        tertiary: '#000000',
        'on-tertiary': '#ffffff',
        background: '#fdf8f8',
        surface: '#fdf8f8',
        'surface-dim': '#ddd9d9',
        'surface-bright': '#fdf8f8',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f7f3f2',
        'surface-container': '#f1edec',
        'surface-container-high': '#ebe7e7',
        'surface-container-highest': '#e5e2e1',
        'on-surface': '#1c1b1b',
        'on-surface-variant': '#46474a',
        outline: '#76777b',
        'outline-variant': '#c7c6ca',
        'inverse-surface': '#313030',
        'inverse-on-surface': '#f4f0ef',
        'inverse-primary': '#c8c6c7',
        'primary-fixed': '#e5e2e3',
        'primary-fixed-dim': '#c8c6c7',
        'secondary-fixed': '#dbe2f9',
        'secondary-fixed-dim': '#bfc6dc',
        'secondary-container': '#dbe2f9',
        'on-secondary-container': '#5c6477',
        'tertiary-fixed': '#e6e2de',
        'tertiary-fixed-dim': '#cac6c2',
        'tertiary-container': '#1c1b19',
        'on-tertiary-container': '#868380',
        'surface-variant': '#e5e2e1',
        'surface-tint': '#5f5e5f',
        error: '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
        'primary-container': '#1b1b1c',
        'on-primary-container': '#858384',
      },
      fontFamily: {
        'plus-jakarta-sans': ['var(--font-plus-jakarta-sans)'],
        inter: ['var(--font-inter)'],
      },
      spacing: {
        'section-gap': '120px',
        gutter: '24px',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        ping: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '75%, 100%': { transform: 'scale(2)', opacity: '0' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        ping: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
}
export default config
