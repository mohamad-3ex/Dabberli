/**********************
 * Tailwind Config (CJS for ESM package)
 **********************/
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        'primary-from': '#7DD3FC',
        'primary-to': '#0EA5A8',
        'accent-from': '#FFB347',
        'accent-to': '#FF7A59',
        'emerald-from': '#A7F3D0',
        'emerald-to': '#059669',
        'card-bg': 'rgba(255,255,255,0.85)'
      }
    }
  },
  plugins: []
}