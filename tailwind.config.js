/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          900: '#0F172A',
          950: '#020617',
        },
        accent: {
          sky: '#3478FF', // primary blue similar to screenshot
          cyan: '#22D3EE',
        },
      },
      boxShadow: {
        'glow-sky': '0 0 40px rgba(52,120,255,0.45)',
        'glow-cyan': '0 0 40px rgba(34,211,238,0.45)',
      },
      backgroundImage: {
        'noise-texture':
          'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 160 160\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'1.2\' numOctaves=\'3\' stitchTiles=\'noStitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.16\'/%3E%3C/svg%3E")',
        'radial-glow':
          'radial-gradient(circle at top left, rgba(52,120,255,0.18), transparent 55%), radial-gradient(circle at bottom right, rgba(34,211,238,0.18), transparent 55%)',
      },
      borderColor: {
        subtle: 'rgba(148,163,184,0.15)',
      },
    },
  },
  plugins: [],
}

