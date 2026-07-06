"use client";

import { useTheme } from "@/components/context/ThemeContext";

export default function ThemeToggle() {
  const { dark, setDark } = useTheme();

  return (
    <button
      onClick={() => setDark(!dark)}
      className={`px-4 py-2 rounded-lg transition ${
        dark
          ? "bg-gray-800 text-white"
          : "bg-yellow-400 text-black"
      }`}
    >
      {dark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}