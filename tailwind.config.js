/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Renaming 'neon' to 'brand' for a professional architecture
        brand: {
          DEFAULT: '#40ff00', // Deep Forest
          light: '#3D7A35',   // For subtle highlights
          dark: '#1B3617',    // For deep shadows/gradients
        },
        // Premium Dark Mode Palette
        surface: {
          ground: '#080808',  // Pure depth background
          card: '#121212',    // Subtle elevation
          border: '#242424',  // Hairline borders
        },
        // Typography colors for hierarchy
        text: {
          primary: '#F5F5F5',
          secondary: '#A3A3A3',
          muted: '#666666',
        },
      },
      fontFamily: {
        // Bebas Neue is great for headings, but Inter or Montserrat 
        // adds a "high-tech" premium feel to the body.
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['"Inter"', '"DM Sans"', 'sans-serif'],
      },
      // Replacing the "pulse" with a more elegant "lag" feel
      animation: {
        'cursor-outer': 'cursorExpand 0.4s cubic-bezier(0.23, 1, 0.32, 1) forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
      },
      keyframes: {
        cursorExpand: {
          '0%': { transform: 'scale(1)', opacity: '0.5' },
          '100%': { transform: 'scale(1.5)', opacity: '0.2' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      // Adding custom utilities for that "Premium" look
      backgroundImage: {
        'glass-gradient': 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)',
      }
    },
  },
  plugins: [],
}