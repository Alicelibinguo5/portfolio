import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      // Night theme. Token names are kept from the old light theme so every page
      // follows: paper = page background, cobalt = main text, rust = pink accent.
      colors: {
        paper: '#1A1C3B',
        cobalt: '#F7F1E6',
        rust: '#FF9FC8',
        'rust-deep': '#FF7DB4',
        navy: '#111230',
        sand: '#2C2F5C',
        panel: '#23264B',
        line: '#363A6E',
        cream: '#F7F1E6',
        ink: '#1A1C3B',
      },
      fontFamily: {
        display: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['var(--font-source-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'serif-zh': ['var(--font-noto-serif-sc)', 'Songti SC', 'STSong', 'serif'],
      },
      boxShadow: {
        botanical: '0 4px 10px -2px rgba(5, 6, 20, 0.35)',
        'botanical-md': '0 14px 30px -8px rgba(5, 6, 20, 0.5)',
        'botanical-lg': '0 24px 48px -12px rgba(5, 6, 20, 0.55)',
        'botanical-xl': '0 30px 60px -14px rgba(5, 6, 20, 0.65)',
      },
      borderRadius: { '3xl': '24px' },
      transitionDuration: { '500': '500ms', '700': '700ms', '1000': '1000ms' },
      transitionTimingFunction: { 'out-botanical': 'cubic-bezier(0.33, 1, 0.68, 1)' },
      animationDelay: { '100': '100ms', '200': '200ms', '300': '300ms' },
    },
  },
  plugins: [require('@tailwindcss/typography')],
} satisfies Config
