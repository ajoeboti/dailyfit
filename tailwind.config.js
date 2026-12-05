/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './privacy.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'Noto Sans TC',
          'Noto Sans SC',
          '-apple-system',
          'BlinkMacSystemFont',
          'PingFang HK',
          'PingFang TC',
          'PingFang SC',
          'Microsoft JhengHei',
          'sans-serif'
        ]
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite'
      }
    }
  },
  plugins: []
};
