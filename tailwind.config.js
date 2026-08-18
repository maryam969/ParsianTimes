/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B1220",        // deep navy background
        ink2: "#121B2E",       // card / panel navy
        ink3: "#1B2740",       // hairline borders, hover states
        parchment: "#EFE7D6",  // warm off-white text
        gold: "#C6A15B",       // primary accent
        goldDim: "#8A6F3E",    // muted gold for secondary text
        crimson: "#7A2430",    // rug-red accent, used sparingly
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "tile-repeat": "url('/tile-pattern.svg')",
      },
    },
  },
  plugins: [],
};
