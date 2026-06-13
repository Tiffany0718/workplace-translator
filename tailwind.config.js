/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'PingFang SC',
          'Microsoft YaHei',
          'sans-serif',
        ],
      },
      colors: {
        ink: '#1d1d1f',
        muted: '#6b665f',
        paper: '#f7f5ef',
        line: '#ded8cc',
        fern: '#2f6f5e',
        coral: '#d96c4a',
        gold: '#b98a2d',
      },
      boxShadow: {
        soft: '0 16px 48px rgba(42, 37, 29, 0.12)',
      },
    },
  },
  plugins: [],
};
