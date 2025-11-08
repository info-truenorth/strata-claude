/**
 * Strata Digital - Tailwind CSS Configuration
 * Version: 1.0
 * Date: November 2025
 *
 * This configuration extends Tailwind CSS with Strata Digital brand tokens
 */

export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],

  theme: {
    extend: {
      // Brand Colors - Updated to Olive/Sage Palette
      colors: {
        // Primary (Olive/Sage) - Previously Teal
        primary: {
          DEFAULT: '#556B4D',      // olive-dark
          light: '#8B9E7F',        // olive-medium
          dark: '#2D3D24',         // olive-darkest
          bg: '#D4E4C1',           // sage-light
        },
        // Secondary (Sage/Tan) - Previously Warm Earth
        secondary: {
          DEFAULT: '#8B9E7F',      // olive-medium
          light: '#D4E4C1',        // sage-light
          dark: '#556B4D',         // olive-dark
          bg: '#F5F2ED',           // warm neutral bg
        },
        // Accent (Tan) - Previously Coral
        accent: {
          DEFAULT: '#C9B8A3',      // tan
          light: '#E0D5C7',        // lighter tan
          dark: '#A89885',         // darker tan
          bg: '#F9F7F4',           // warm light bg
        },
        // Keep named colors for backward compatibility
        sage: {
          light: '#D4E4C1',
          medium: '#8B9E7F',
          dark: '#556B4D',
        },
        olive: {
          light: '#D4E4C1',
          DEFAULT: '#8B9E7F',
          dark: '#556B4D',
          darkest: '#2D3D24',
        },
        tan: '#C9B8A3',
        charcoal: '#333333',
        // Functional Colors
        success: {
          DEFAULT: '#10B981',
          bg: '#D1FAE5',
        },
        warning: {
          DEFAULT: '#F59E0B',
          bg: '#FEF3C7',
        },
        error: {
          DEFAULT: '#EF4444',
          bg: '#FEE2E2',
        },
        info: {
          DEFAULT: '#3B82F6',
          bg: '#DBEAFE',
        },
      },

      // Typography
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        brand: ['Inter', 'system-ui', 'sans-serif'],
      },

      // Custom Animations
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-out': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'fade-out': 'fade-out 0.3s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
        'slide-down': 'slide-down 0.5s ease-out',
        'pulse-slow': 'pulse-slow 3s ease-in-out infinite',
      },

      // Container
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
          xl: '5rem',
          '2xl': '6rem',
        },
      },

      // Z-Index Scale
      zIndex: {
        'dropdown': '1000',
        'sticky': '1020',
        'fixed': '1030',
        'modal-backdrop': '1040',
        'modal': '1050',
        'popover': '1060',
        'tooltip': '1070',
      },
    },
  },

  plugins: [],

  // Safelist (classes that should never be purged)
  safelist: [
    'text-primary',
    'text-secondary',
    'text-accent',
    'bg-primary',
    'bg-secondary',
    'bg-accent',
    'border-primary',
    'border-secondary',
    'border-accent',
  ],
};
