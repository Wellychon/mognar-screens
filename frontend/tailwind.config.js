/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        terracotta: {
          DEFAULT: '#ac440e',
          hover: '#8d3608',
          soft: '#f5e6dc',
          tint: '#fbf1ea',
        },
        navy: {
          900: '#10283c',
          800: '#1d3141',
          700: '#0f2537',
          ink: '#1d242a',
        },
        paper: {
          DEFAULT: '#f5f2f0',
          2: '#fbf9f7',
        },
        bone: {
          DEFAULT: '#ddd5ce',
          2: '#ece6df',
        },
        ink: {
          900: '#1d242a',
          700: '#3d3830',
          500: '#7a7167',
          400: '#9c9388',
          300: '#c4bcb3',
        },
        sage: '#b9c5cc',
        peach: '#d49c7e',
        status: {
          green: '#16A34A',
          greenbg: '#F0FDF4',
          yellow: '#D97706',
          yellowbg: '#FFFBEB',
          red: '#DC2626',
          redbg: '#FEF2F2',
        },
        persona: {
          admin: '#5a3a72',
          gestor: '#ac440e',
          arq: '#2d5266',
          eng: '#4a6b3e',
          cli: '#b56d3a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Cormorant', 'serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      },
      boxShadow: {
        1: '0 1px 2px rgba(29,36,42,.05), 0 1px 3px rgba(29,36,42,.06)',
        2: '0 4px 12px rgba(29,36,42,.10)',
        3: '0 24px 48px -16px rgba(16,40,60,.25)',
      },
      borderRadius: {
        sm: '6px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      }
    },
  },
  plugins: [],
}
