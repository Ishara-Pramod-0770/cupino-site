/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cupino Coffee Shop Color Palette
        'coffee': {
          50: '#fdf8f3',
          100: '#f9ede1',
          200: '#f2d9c2',
          300: '#e8bf99',
          400: '#dc9d6e',
          500: '#d18249',
          600: '#c36a3a',
          700: '#a25331',
          800: '#82442e',
          900: '#6a3928',
          950: '#391c13',
        },
        'cream': {
          50: '#fefdfb',
          100: '#fdf9f3',
          200: '#faf3e7',
          300: '#f5e8d5',
          400: '#edd6b8',
          500: '#e3c199',
          600: '#d5a673',
          700: '#c28b52',
          800: '#9f7044',
          900: '#815c3a',
          950: '#442f1d',
        },
        'terracotta': {
          50: '#fdf5f3',
          100: '#fce8e4',
          200: '#fbd5cd',
          300: '#f7b7a9',
          400: '#f08d77',
          500: '#e5674c',
          600: '#d14d30',
          700: '#af3d25',
          800: '#913622',
          900: '#783222',
          950: '#41160d',
        },
        'olive': {
          50: '#f7f8f4',
          100: '#eceee4',
          200: '#d9ddcb',
          300: '#bfc5a9',
          400: '#a3ab85',
          500: '#879167',
          600: '#6a7450',
          700: '#535b41',
          800: '#444a37',
          900: '#3b4030',
          950: '#1e2118',
        },
      },
      fontFamily: {
        'display': ['Playfair Display', 'Georgia', 'serif'],
        'body': ['Lato', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'steam': 'steam 3s ease-out infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in-left': 'fadeInLeft 0.8s ease-out forwards',
        'fade-in-right': 'fadeInRight 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'slide-down': 'slideDown 0.5s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        steam: {
          '0%': { transform: 'translateY(0) scaleX(1)', opacity: '0.4' },
          '100%': { transform: 'translateY(-40px) scaleX(1.5)', opacity: '0' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'coffee-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d18249' fill-opacity='0.08'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
