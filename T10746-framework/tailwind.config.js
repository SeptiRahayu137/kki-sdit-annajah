/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FCF7EE",
        emeraldThi: "#0A6B4A",
        navyThi: "#1E313B",
        slateThi: "#243844",
        pastelBlue: "#E8F3FA",
        pastelPink: "#FDF0EE",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
