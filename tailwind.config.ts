import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#120F1A", // latar utama (ungu malam)
        plum: "#1D1727", // permukaan sekunder
        blush: "#F1E4E0", // teks utama
        rose: "#E58FA3", // aksen romantis
        gold: "#F2C98B", // cahaya lilin
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
