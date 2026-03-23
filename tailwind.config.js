/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'studio-black': '#080808',
        'studio-near-black': '#0d0d0d',
        'studio-white': '#fafaf7',
        'studio-off-white': '#e8e4dc',
        'studio-accent': '#c8a96e',
        'studio-mid': '#555555',
        'studio-dim': '#2a2a2a',
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'sans-serif'],
        serif: ['var(--font-dm-serif)', 'serif'],
      },
      transitionTimingFunction: {
        'cinematic': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'cinema-in': 'cubic-bezier(0.55, 0, 1, 0.45)',
      },
      transitionDuration: {
        '400': '400ms',
        '700': '700ms',
        '900': '900ms',
      },
    },
  },
  plugins: [],
}
