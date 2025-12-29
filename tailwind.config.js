module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./*.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Warm saffron that suggests culinary richness and craft
        primary: {
          DEFAULT: "#D4761A", // orange-600
          50: "#FEF7ED",
          100: "#FDECD1",
          200: "#FBD6A3",
          300: "#F8BA6A",
          400: "#F59A3F",
          500: "#F17F1A",
          600: "#D4761A",
          700: "#B35710",
          800: "#8F4510",
          900: "#743A11",
        },
        // Secondary Colors - Earthy brown grounding professional warmth and reliability
        secondary: {
          DEFAULT: "#8B4513", // brown-700
          50: "#F8F4F0",
          100: "#EDE3D8",
          200: "#D9C4B0",
          300: "#C19F81",
          400: "#A97B59",
          500: "#9A6240",
          600: "#8B4513",
          700: "#733A10",
          800: "#5E3110",
          900: "#4D2A10",
        },
        // Accent Colors - Golden highlight for special menu items and moments
        accent: {
          DEFAULT: "#E8B547", // yellow-600
          50: "#FEFBF0",
          100: "#FDF5D9",
          200: "#FBEAB3",
          300: "#F7D983",
          400: "#F2C551",
          500: "#E8B547",
          600: "#D19A2A",
          700: "#AE7A1F",
          800: "#8D611D",
          900: "#74501C",
        },
        // Background Colors - Warm cream canvas that enhances food photography
        background: {
          DEFAULT: "#FEFCF8", // warmGray-50
          dark: "#F5F2ED", // warmGray-100
        },
        // Surface Colors - Subtle depth for cards and content sections
        surface: {
          DEFAULT: "#F5F2ED", // warmGray-100
          hover: "#EBE6DF",
          active: "#E1DAD1",
        },
        // Text Colors
        text: {
          primary: "#2C1810", // brown-900
          secondary: "#5D4E42", // brown-600
          tertiary: "#8B7A6E",
          inverse: "#FEFCF8",
        },
        // Success Colors - Fresh herb green for positive confirmations
        success: {
          DEFAULT: "#7A8450", // olive-600
          50: "#F5F7F0",
          100: "#E8ECDB",
          200: "#D1DABA",
          300: "#B3C291",
          400: "#96A96D",
          500: "#7A8450",
          600: "#647040",
          700: "#4F5A35",
          800: "#41492E",
          900: "#383E28",
        },
        // Warning Colors - Caramelized amber for gentle urgency without alarm
        warning: {
          DEFAULT: "#C17817", // amber-700
          50: "#FEF8ED",
          100: "#FDECD1",
          200: "#FBD6A3",
          300: "#F8BA6A",
          400: "#F49A3F",
          500: "#E8841A",
          600: "#C17817",
          700: "#9F5E12",
          800: "#814C13",
          900: "#6C4013",
        },
        // Error Colors - Paprika red that signals concern with warmth
        error: {
          DEFAULT: "#A0442C", // red-800
          50: "#FDF4F2",
          100: "#FAE5E1",
          200: "#F5CFC8",
          300: "#EDAFA3",
          400: "#E18270",
          500: "#D05E47",
          600: "#BD4530",
          700: "#A0442C",
          800: "#833928",
          900: "#6D3426",
        },
        // Border Colors
        border: {
          DEFAULT: "#F5F2ED", // warmGray-100
          light: "#EBE6DF",
          dark: "#D9D0C5",
        },
      },
      fontFamily: {
        headline: ['"Crimson Text"', 'serif'], // Headlines
        body: ['"Source Sans 3"', 'sans-serif'], // Body text
        cta: ['"Crimson Text"', 'serif'], // CTAs
        accent: ['Italiana', 'cursive'], // Accents for chef signatures
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
      },
      boxShadow: {
        'warm': '0 4px 12px rgba(212, 118, 26, 0.15)',
        'warm-sm': '0 2px 6px rgba(212, 118, 26, 0.1)',
        'warm-lg': '0 8px 24px rgba(212, 118, 26, 0.2)',
        'warm-xl': '0 12px 36px rgba(212, 118, 26, 0.25)',
      },
      borderRadius: {
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
      },
      transitionDuration: {
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'out': 'cubic-bezier(0, 0, 0.2, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 400ms ease-out',
        'slide-up': 'slideUp 400ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}