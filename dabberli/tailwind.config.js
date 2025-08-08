module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [require('@tailwindcss/forms')],
  safelist: [
    'bg-gradient-to-br','bg-gradient-to-r',
    'from-blue-500','to-cyan-500',
    'from-green-500','to-emerald-500',
    'from-purple-500','to-pink-500',
    'from-indigo-500','to-blue-500',
    'from-pink-500','to-rose-500',
    'from-orange-500','to-red-500',
    'from-yellow-500','to-orange-500',
    'from-teal-500','to-green-500',
    'from-red-500','to-pink-500',
    'from-gray-500','to-slate-600',
    'from-violet-500','to-purple-500',
  ],
};