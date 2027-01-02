/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#2563EB',      // Deep electric blue
          royal: '#1D4ED8',     // High-contrast blue (light mode accent)
          cyan: '#22D3EE',      // Crisp cyan highlight (dark mode accent)
          sky: '#0284C7',       // High-contrast cyan-blue (light mode)
          dark: '#050A14',      // Midnight deep navy canvas
          surface: '#0B1324',   // Navy surface for cards
          elevated: '#111D35',  // Elevated navy card
          border: '#1A2B4C',    // Hairline navy border
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Bricolage Grotesque', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 36px -10px rgba(34, 211, 238, 0.35)',
        'glow-blue': '0 0 32px -10px rgba(37, 99, 235, 0.45)',
        'elevated': '0 16px 40px -16px rgba(2, 6, 23, 0.55), 0 0 0 1px rgba(148, 163, 184, 0.08)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
