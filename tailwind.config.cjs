const defaultTheme = require("tailwindcss/defaultTheme");
const plugin = require("tailwindcss/plugin");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [
    // kbd: a large screen with a mouse (so most likely a keyboard too). Pong is only
    // offered there: a phone or tablet in landscape can be lg-wide but has no arrow keys.
    plugin(({ addVariant }) => {
      addVariant("kbd", "@media (min-width: 1024px) and (hover: hover) and (pointer: fine)");
    }),
  ],
};


