"use client";
import { useEffect } from "react";
import { Moon } from "./Icons";
/* Removable dark mode. */
export function ThemeInit() {
  useEffect(() => {
    const t =
      localStorage.getItem("ke-theme") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.classList.toggle("dark", t === "dark");
  }, []);
  return null;
}
export default function ThemeToggle() {
  return (
    <button
      aria-label="Toggle dark mode"
      className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface"
      onClick={() => {
        const d = document.documentElement.classList.toggle("dark");
        localStorage.setItem("ke-theme", d ? "dark" : "light");
      }}
    >
      <Moon />
    </button>
  );
}
