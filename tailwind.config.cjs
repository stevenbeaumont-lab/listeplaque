// ParcLive design system (refonte du 28/11/2026) — une seule source pour la palette, les polices, les rayons et les ombres.
const path = require("node:path");
module.exports = {
  darkMode: "class",
  content: [path.join(__dirname, "app.jsx")],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Archivo Variable"', "Archivo", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        display: ['"Archivo Variable"', "Archivo", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      colors: {
        // Thème clair : papier chaud (50), surfaces blanches, filets (200), encre (900/950)
        stone: { 50: "#f1f2f0", 100: "#e8eae6", 200: "#dde0dc", 300: "#c9cdc8", 400: "#8a93a3", 500: "#5f6877", 600: "#4d5663", 700: "#3f4753", 800: "#1e2530", 900: "#12161c", 950: "#0b0e13" },
        // Thème sombre : encre bleutée (950 = fond du menu et de l'écran sombre)
        zinc: { 50: "#f2f4f7", 100: "#e6e9ee", 200: "#d2d7df", 300: "#b6becc", 400: "#8a93a3", 500: "#6b7585", 600: "#4a5362", 700: "#2a3140", 800: "#1e2530", 900: "#151a22", 950: "#0b0e13" },
        // Bleu Ford : le seul accent (actions, élément actif, liens)
        blue: { 50: "#eff5ff", 100: "#deeaff", 200: "#bfd6ff", 300: "#93b8ff", 400: "#6aa3ff", 500: "#3f7deb", 600: "#2a6be0", 700: "#1f5fd6", 800: "#184baa", 900: "#143d87", 950: "#0e2757" },
      },
      borderRadius: { lg: "0.5rem", xl: "0.625rem", "2xl": "0.75rem" },
      boxShadow: {
        sm: "0 1px 0 rgba(11,14,19,0.04)",
        DEFAULT: "0 1px 2px rgba(11,14,19,0.06)",
        md: "0 4px 12px -2px rgba(11,14,19,0.10), 0 2px 4px -2px rgba(11,14,19,0.05)",
        lg: "0 12px 28px -6px rgba(11,14,19,0.18), 0 4px 8px -4px rgba(11,14,19,0.08)",
        xl: "0 24px 48px -12px rgba(11,14,19,0.28)",
      },
    },
  },
  plugins: [],
};
