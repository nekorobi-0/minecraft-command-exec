/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#0a192f',
          panel: '#0a192f',
          primary: '#00f3ff', // Cyan
          secondary: '#7000ff', // Purple
          primarylight: '#fff3ff',//light primary
          accent: '#ff003c', // Red/Pink
          text: '#e0f7fa',
          dim: 'rgba(0, 243, 255, 0.1)',
        }
      },
      fontFamily: {
        cyber: ['"Orbitron"', 'sans-serif'],
        mono: ['"Share Tech Mono"', 'monospace'],
      },
      backgroundImage: {
        'cyber-grid': "linear-gradient(to right, #0a192f 1px, transparent 1px), linear-gradient(to bottom, #0a192f 1px, transparent 1px)",
      },
      boxShadow: {
        'neon-blue': '0 0 5px #00f3ff, 0 0 10px #00f3ff',
        'neon-purple': '0 0 5px #7000ff, 0 0 10px #7000ff',
      }
    },
  },
  plugins: [],
}