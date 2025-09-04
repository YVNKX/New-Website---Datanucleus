/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}", "./node_modules/flowbite/**/*.js"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      headerBGround: "#0A0E27",
      bordercolor: "#288EC1",
      textColor: "fffff",
      // cardBGround: "#051C3C",
      bgroundColor: "#F2F6FE",
      white: "#ffffff",
      black: "000000",
      purple: "#3f3cbb",
      midnight: "#121063",
      metal: "#565584",
      tahiti: "#3ab7bf",
      silver: "#ecebff",
      "bubble-gum": "#ff77e9",
      bermuda: "#78dcca",
      herotext: "#87d3f8",
      learnMore: "#d9d9d9",
      buttonBground: "#D9D9D9",
      buttonTextColor: "#2D7BF6",
      blurBackground: "rgba(0, 0, 0, 0.5)",
      coloredText: "#FF8398",
      buttonColor: "#FF8398",
    },

    extend: {
      backgroundImage: {},
    },
  },
  plugins: [require("flowbite/plugin")],
  darkMode: "class",
};
