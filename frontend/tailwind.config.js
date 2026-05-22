import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
    },
  },
  daisyui: {
    themes: [
      {
        supermarket: {
          primary: "#0f766e",
          secondary: "#f59e0b",
          accent: "#2563eb",
          neutral: "#111827",
          "base-100": "#f5f7fb",
          "base-200": "#e9eef6",
          "base-300": "#d6dfeb",
          info: "#0ea5e9",
          success: "#10b981",
          warning: "#f59e0b",
          error: "#ef4444",
        },
      },
    ],
  },
  plugins: [daisyui],
};
