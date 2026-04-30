/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        paper: "#fbfaf7",
        sage: "#6f8f72",
        coral: "#d66b58"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(23, 32, 42, 0.10)"
      }
    }
  },
  plugins: []
};
