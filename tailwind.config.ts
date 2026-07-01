import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F6F1ED",
        aubergine: "#160B22",
        plum: "#8A4EFF",
        lavender: "#BBA3FF",
        "lavender-pale": "#EFE8FF",
        taupe: "#B7A095",
        moss: "#6F7D68",
        body: "#5F5A63"
      },
      fontFamily: {
        serif: ["Playfair Display", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "Montserrat", "Poppins", "Arial", "sans-serif"]
      },
      boxShadow: {
        soft: "0 22px 70px rgba(22, 11, 34, 0.11)",
        lift: "0 18px 40px rgba(138, 78, 255, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
