/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f3eee2",
        cream: "#faf6ea",
        ink: "#141414",
        pencil: "#6b6860",
        marker: "#ff5a1f",
        highlight: "#ffe85c",
        pen: "#2f6bff",
        redpen: "#e5342b",
        mint: "#3ae88a",
        pink: "#ff8fb1",
        screen: "#0c0f0e",
        kraft: "#ba8c59",
        foldblue: "#1b3a7a",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Bricolage Grotesque"', 'Syne', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
        syne: ['Syne', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 4s ease-in-out infinite',
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
