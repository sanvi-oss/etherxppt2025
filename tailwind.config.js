/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
        'slide-in-left': 'slideInLeft 1s ease-out',
        'slide-in-right': 'slideInRight 1s ease-out',
        'slide-in-up': 'slideInUp 1s ease-out',
        'slide-in-down': 'slideInDown 1s ease-out',
        'zoom-in': 'zoomIn 0.8s ease-out',
        'zoom-out': 'zoomOut 0.8s ease-out',
        'rotate-in': 'rotateIn 1s ease-out',
        'bounce-in': 'bounceIn 1s ease-out',
        'flip-in-x': 'flipInX 1s ease-out',
        'flip-in-y': 'flipInY 1s ease-out',
      },
      keyframes: {
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideInLeft: {
          'from': { transform: 'translateX(-100%)' },
          'to': { transform: 'translateX(0)' },
        },
        slideInRight: {
          'from': { transform: 'translateX(100%)' },
          'to': { transform: 'translateX(0)' },
        },
        slideInUp: {
          'from': { transform: 'translateY(100%)' },
          'to': { transform: 'translateY(0)' },
        },
        slideInDown: {
          'from': { transform: 'translateY(-100%)' },
          'to': { transform: 'translateY(0)' },
        },
        zoomIn: {
          'from': { transform: 'scale(0)' },
          'to': { transform: 'scale(1)' },
        },
        zoomOut: {
          'from': { transform: 'scale(1.5)' },
          'to': { transform: 'scale(1)' },
        },
        rotateIn: {
          'from': { transform: 'rotate(-360deg)', opacity: '0' },
          'to': { transform: 'rotate(0deg)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        flipInX: {
          'from': { transform: 'perspective(400px) rotateX(90deg)', opacity: '0' },
          'to': { transform: 'perspective(400px) rotateX(0deg)', opacity: '1' },
        },
        flipInY: {
          'from': { transform: 'perspective(400px) rotateY(90deg)', opacity: '0' },
          'to': { transform: 'perspective(400px) rotateY(0deg)', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
}