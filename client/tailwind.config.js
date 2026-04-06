/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Legacy palette (kept to avoid breaking older pages/components)
        legacyPrimary: '#2b6cb0',
        legacySecondary: '#718096',
        accent: '#d69e2e',

        // Stitch theme tokens
        'inverse-primary': '#ffb59b',
        'surface-variant': '#d8cbb5',
        'surface-container-high': '#ebe0c8',
        'on-background': '#2c2416',
        'on-surface': '#2c2416',
        'on-tertiary-fixed-variant': '#443b2e',
        'tertiary-fixed': '#e3d8c4',
        'on-tertiary-container': '#6b5e4c',
        'surface-container-lowest': '#ffffff',
        'on-primary-fixed': '#370e01',
        outline: '#85736d',
        'secondary-fixed': '#ffe08f',
        'on-surface-variant': '#5e5140',
        secondary: '#755b00',
        'on-secondary-fixed-variant': '#584400',
        'secondary-fixed-dim': '#e6c364',
        'on-tertiary-fixed': '#241d15',
        'tertiary-container': '#352e25',
        'on-secondary': '#ffffff',
        'inverse-on-surface': '#f5ecd7',
        'surface-container-low': '#f5ecd7',
        'outline-variant': '#c9b6ac',
        'primary-container': '#4a1c0a',
        'surface-container': '#ebe0c8',
        'on-primary': '#ffffff',
        'secondary-container': '#fed977',
        error: '#ba1a1a',
        'on-primary-container': '#c68067',
        primary: '#2e0900',
        'inverse-surface': '#353022',
        'surface-dim': '#d9cea9',
        'on-tertiary': '#ffffff',
        'error-container': '#ffdad6',
        'on-secondary-container': '#785d00',
        tertiary: '#241d15',
        'primary-fixed': '#ffdbcf',
        'on-primary-fixed-variant': '#6e3824',
        'on-secondary-fixed': '#241a00',
        'on-error': '#ffffff',
        'primary-fixed-dim': '#ffb59b',
        'on-error-container': '#93000a',
        'tertiary-fixed-dim': '#c4b9a7',
        background: '#f5ecd7',
        'surface-tint': '#8a4f39',
        'surface-container-highest': '#d8cbb5',
        surface: '#f5ecd7',
        'surface-bright': '#fcf5e5'
      },
      borderRadius: {
        DEFAULT: '0.125rem',
        lg: '0.25rem',
        xl: '0.5rem',
        full: '0.75rem'
      },
      fontFamily: {
        headline: ['Newsreader'],
        body: ['Work Sans'],
        label: ['Work Sans']
      }
    }
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')]
};

