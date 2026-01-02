
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        slate: {
          950: '#0F172A', // bg-primary
          900: '#1E293B', // bg-secondary
          800: '#334155', // bg-tertiary
          700: '#475569', // border
          600: '#64748B', // text-tertiary
          500: '#94A3B8', // text-secondary
          400: '#CBD5E1',
          100: '#F1F5F9', // text-primary
        },
        blue: {
          500: '#3B82F6', // accent
          600: '#2563EB', // accent-hover
        }
      },
      boxShadow: {
        'subtle': '0 1px 2px rgba(0,0,0,0.3)',
        'card': '0 4px 6px rgba(0,0,0,0.4)',
        'floating': '0 10px 15px rgba(0,0,0,0.5)',
        'glow': '0 0 0 2px rgba(59, 130, 246, 0.5)',
      }
    },
  },
  plugins: [],
}
