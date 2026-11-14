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
          blue: '#2563EB',      // Electric blue primary
          electric: '#3B82F6',  // Bright electric blue
          cyan: '#38BDF8',      // Vivid highlight cyan
          crimson: '#EF4444',   // Subtle accent red
          dark: '#070B14',      // Deepest Navy black background
          surface: '#0E1626',   // Navy surface for cards
          elevated: '#152238',  // Elevated navy card
          border: '#1E2D4A',    // Subtle navy border
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -5px rgba(37, 99, 235, 0.35)',
        'glow-sm': '0 0 15px -3px rgba(37, 99, 235, 0.25)',
        'elevated': '0 10px 30px -10px rgba(0, 0, 0, 0.3), 0 0 1px 1px rgba(255, 255, 255, 0.05)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};

