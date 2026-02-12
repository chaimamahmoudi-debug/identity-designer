/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts,scss}",
  ],
  theme: {
    extend: {
      // Set the base screen to 1440px as per design system requirements
      screens: {
        'desktop': '1440px',
      },
      colors: {
        brand: {
          // Updated to the vibrant green from your screenshot
          DEFAULT: '#00C07F', 
          dark: '#00A86B',
          light: '#00E094',
        },
        dark: {
          bg: '#0D1117',      // Deep navy background
          input: '#161B22',   // Input field background
          text: '#BFC5D1',    // Muted text for subtitles and labels
        },
        accent: {
          purple: '#8D8FFF',  // Signature Brand highlight
          'purple-dim': '#6A6BCC', // Top-right graduation color
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'sans-serif'],
        // Added IBM Plex Sans for the navbar "Brand Builder" text
        'ibm-plex': ['IBM Plex Sans', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 30px rgba(0, 0, 0, 0.1)',
        'button': '0 4px 15px rgba(0, 192, 127, 0.3)',
        // Exact glow for the input field
        'glow-purple': '0px 4px 30px 2px rgba(141, 143, 255, 0.5)', 
      },
      borderRadius: {
        'card': '20px',
        'S8': '8px', // Spacing/S8 border radius
      },
      // Animation and filter utilities for the graduation glows
      blur: {
        '200': '200px',
      }
    },
  },
  plugins: [
    // Plugin to handle the complex 90deg linear-gradient border
    function({ addUtilities }) {
      addUtilities({
        '.border-gradient-brand': {
          'border-width': '1px',
          'border-style': 'solid',
          'border-image-source': 'linear-gradient(90deg, rgba(12, 16, 20, 0.9) 0%, rgba(141, 143, 255, 0.63) 48.56%, rgba(12, 16, 20, 0.66) 96.63%)',
          'border-image-slice': '1',
        },
      })
    }
  ],
}