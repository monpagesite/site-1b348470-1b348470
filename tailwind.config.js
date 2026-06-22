/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        Primary: '#1A3A52',
        Secondary: '#2C5F7C',
        Accent: '#D4AF37',
        Background: '#FDFBF7',
        Surface: '#F5F1E8',
        Text: '#1F1F1F',
        'Text-muted': '#6B6B6B',
        Border: '#E8E3D6',
        Success: '#2D7A4F',
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.02em',
      },
      maxWidth: {
        prose: '65ch',
      },
    },
  },
  plugins: [],
}
