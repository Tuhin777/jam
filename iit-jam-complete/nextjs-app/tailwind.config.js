/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light Mode — GitHub Light
        light: {
          bg:            '#ffffff',
          surface:       '#f6f8fa',
          surface2:      '#eaeef2',
          primary:       '#0969da',
          accent:        '#0969da',
          'accent-green':'#1a7f37',
          'accent-purple':'#8250df',
          text:          '#1f2328',
          'text-secondary': '#57606a',
          border:        '#d0d7de',
          hover:         '#f3f4f6',
        },
        // Dark Mode — GitHub Dark (blue-tinted)
        dark: {
          bg:            '#0d1117',
          surface:       '#161b22',
          surface2:      '#21262d',
          primary:       '#58a6ff',
          accent:        '#58a6ff',
          'accent-green':'#3fb950',
          'accent-purple':'#bc8cff',
          text:          '#e6edf3',
          'text-secondary': '#8b949e',
          border:        '#30363d',
          hover:         '#1c2128',
        },
      },
      backgroundImage: {
        'gradient-light': 'linear-gradient(135deg, #0969da 0%, #2da44e 100%)',
        'gradient-dark':  'linear-gradient(135deg, #58a6ff 0%, #3fb950 100%)',
        'gradient-accent-light': 'linear-gradient(135deg, #0969da 0%, #8250df 100%)',
        'gradient-accent-dark':  'linear-gradient(135deg, #58a6ff 0%, #bc8cff 100%)',
      },
      boxShadow: {
        'gh-light': '0 1px 3px rgba(31,35,40,0.12), 0 8px 24px rgba(66,74,83,0.12)',
        'gh-dark':  '0 1px 3px rgba(1,4,9,0.8)',
        'card-light': '0 0 0 1px rgba(208,215,222,0.8)',
        'card-dark':  '0 0 0 1px rgba(48,54,61,0.8)',
      },
      animation: {
        'fade-in':    'fadeIn 0.4s ease-out',
        'slide-up':   'slideUp 0.4s ease-out',
        'scale-in':   'scaleIn 0.2s ease-out',
        'count-up':   'countUp 1s ease-out',
        'shimmer':    'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeIn:   { '0%': { opacity: '0' },                       '100%': { opacity: '1' } },
        slideUp:  { '0%': { transform: 'translateY(16px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        scaleIn:  { '0%': { transform: 'scale(0.95)', opacity: '0' },      '100%': { transform: 'scale(1)', opacity: '1' } },
        shimmer:  { '0%': { backgroundPosition: '-200% 0' },      '100%': { backgroundPosition: '200% 0' } },
      },
    },
  },
  plugins: [],
};
