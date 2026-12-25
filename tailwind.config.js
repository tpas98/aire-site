/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#1a2e4a',
        'navy-mid': '#2c4a6b',
        accent: '#5a9bbf',
        'sky-deep': '#7ec2df',
        'sky-light': '#c8e6f5',
        'off-white': '#f3f8fc',
        muted: '#566b82',
        deep: '#2c6f8f',
        ink: '#0a1424',
        'ink-2': '#0f1d33',
        salmon: '#e8907e',
        gold: '#f5d78e',
        teal: '#84afb5',
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #d8ecf8 0%, #b0d1e8 52%, #90bada 100%)',
        'section-gradient': 'linear-gradient(150deg, #eaf5fb 0%, #c5dff0 100%)',
        'dark-gradient': 'linear-gradient(135deg, #1a2e4a 0%, #0f1e32 100%)',
      },
      animation: {
        ticker: 'ticker 30s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [
    // Landscape screens from tablet size up: the homepage hero's side-by-side layout
    require('tailwindcss/plugin')(({ addVariant }) => addVariant('wide', '@media (min-width: 768px) and (min-aspect-ratio: 1/1)')),
  ],
}
