  /** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["index.html", "index1.html"],
  theme: {
    screens: {
      
      sm: "639px",
      md: "1024px",
      lg: "1448px",
      
    },
    extend: {
      container: {
        center: true,
        padding: "16px",
      },
    },
  },
  plugins: [],
};

