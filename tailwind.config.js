/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1440px' },
    extend: {
      colors: {
        forest: { DEFAULT: '#123D34', deep: '#092C25', sage: '#527467', mist: '#DCE4DF' },
        gold: { DEFAULT: '#B89B5E', light: '#D8C49B', deep: '#7A6434' },
        ivory: '#F8F6F0',
        beige: '#EFECE4',
        ink: '#242824',
        muted: '#62685F',
        line: '#E4E5DF',
      },
      fontFamily: {
        // Headings: Google Sans · Body: Inter
        serif: ['"Google Sans Variable"', '"Google Sans"', 'system-ui', 'sans-serif'],
        heading: ['"Google Sans Variable"', '"Google Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(2.9rem, 1.2rem + 5.4vw, 6rem)', { lineHeight: '1.04', letterSpacing: '-0.02em' }],
        // Section headings (every section except the hero): 40px → 48px (md) → 56px (lg), semibold. Larger sizes are in index.css
        display: ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.01em', fontWeight: '600' }],
        title: ['clamp(1.5rem, 1.2rem + 0.8vw, 1.875rem)', { lineHeight: '1.15' }],
        eyebrow: ['0.75rem', { lineHeight: '1', letterSpacing: '0.24em' }],
      },
      maxWidth: { site: '1440px', inner: '1280px' },
      borderRadius: { sm: '4px', DEFAULT: '6px', md: '10px', lg: '16px' },
      transitionTimingFunction: { lux: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
}
