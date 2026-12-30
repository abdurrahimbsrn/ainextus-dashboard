// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // React dosyalarını kapsar
  ],
  theme: {
    extend: {
      keyframes: {
        slide: {
          '0%': { left: '-33%' },
          '50%': { left: '100%' },
          '100%': { left: '100%' },
        },
      },
      animation: {
        slide: 'slide 1.5s infinite linear',
      },
    },
  },
  plugins: [],
}
