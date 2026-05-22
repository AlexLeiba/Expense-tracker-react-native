/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./components/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#7d7abc",
        secondary: "#ef767a",
        tertiary: "#dabe1c",
        destructive: "#c91717",
        success: "#23F0C7",
        dark: "#171717",
        light: "#f8f7f7",
        textPrimary: "#171717",
        textSecondary: "#5a5a5a",
        background: "#f8f7f7",

        // dark theme
        darkTextPrimary: "#f8f7f7",
        darkTextSecondary: "#d6d4d4",
        darkBackground: "#171717",
        darkForeground: "#000000",
      },
      fontFamily: {
        "sans-regular": ["sans-regular"],
        "sans-bold": ["sans-bold"],
        "sans-medium": ["sans-medium"],
        "sans-light": ["sans-light"],
        "sans-semibold": ["sans-semi-bold"],
        "sans-extrabold": ["sans-extra-bold"],
      },
    },
  },
  plugins: [],
  darkMode: "class",
};
