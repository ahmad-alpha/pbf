/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pbf: {
          primary: "#0ea5e9", // Electric Blue
          secondary: "#84cc16", // Neon Green (Shuttlecock vibe)
          accent: "#f97316", // Fiery Orange
          dark: "#0f172a", // Deep Slate
          light: "#f8fafc", // Off-white
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
    },
  },
  plugins: [],
};
export default config;
