/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB', // Azul técnico
        secondary: '#1E293B', // Oscuro elegante
        accent: '#F59E0B', // Naranja alerta/acción
        success: '#10B981',
        danger: '#EF4444',
      }
    },
  },
  plugins: [],
}
