/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'coral': '#FF3D42',
        'coral-dark': '#E6363B',
        'coral-strong': '#D42A31',
        'coral-soft': '#FFF4F4',
        'navy': '#142653', 
        'navy-light': '#1A2F66',
        'navy-light': '#1A2F66',
        'gray-50': '#F7F7F7',
      },
      maxWidth: {
        '7xl': '1140px',
      },
      borderRadius: {
        'lg': '8px',
      },
      backgroundImage: {
        'hero-pattern': 'linear-gradient(120deg, #F7F7F7 0%, #FFFFFF 100%)',
      },
    },
  },
  plugins: [],
};
