/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF7F1",
        ink: "#233238",
        sky: {
          DEFAULT: "#3E7CA6",
          dark: "#2C5C7E",
          light: "#EAF2F8",
        },
        moss: {
          DEFAULT: "#4C7A6B",
          dark: "#365749",
          light: "#E7F0EC",
        },
        apricot: {
          DEFAULT: "#F2A65A",
          dark: "#D98A3D",
          light: "#FCEBD9",
        },
      },
      fontFamily: {
        display: ["Fredoka", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
