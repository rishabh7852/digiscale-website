/** @type {import('tailwindcss').Config} */
export default {
content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: "#FFF23A",
          orange: "#FDC60B",
          amber: "#F28F3F",
          coral: "#ED693C",
          red: "#E83E39",
        },
      },
    },
  },
  plugins: [],
};
