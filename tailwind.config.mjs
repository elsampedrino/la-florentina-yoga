/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#b87333',      // madera cálida
        secondary: '#f5f0e6',    // beige claro
        dark: '#1e1e1e',         // fondo oscuro de contraste
        text: '#2c2c2c',         // texto principal
        accent: '#ffb347',       // botones destacados
        'accent-hover': '#e69527' // hover de botones
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}