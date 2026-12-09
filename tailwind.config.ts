import type { Config } from "tailwindcss";
const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: c("bg"),
        surface: c("surface"),
        ink: c("ink"),
        muted: c("muted"),
        line: c("line"),
        primary: c("primary"),
        "on-primary": c("on-primary"),
        accent: c("accent"),
        success: c("success"),
        danger: c("danger"),
        warn: c("warn"),
        phthalo: c("phthalo"),
      },
      fontFamily: {
        serif: ["var(--font-body)", "Centaur", "Georgia", "serif"],
        display: ["Gabriola", "var(--font-body)", "Georgia", "serif"],
      },
      borderRadius: { arch: "999px" },
    },
  },
  plugins: [],
} satisfies Config;
