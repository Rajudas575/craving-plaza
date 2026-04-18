import { useEffect, useState } from "react";
import lightMode from "../assets/light-mode.png";
import darkMode from "../assets/dark-mode.png";

export default function ThemeToggle({ dark, setDark }) {
  const toggleTheme = () => {
    const root = document.documentElement;

    setDark((prev) => {
      const newDark = !prev;

      if (newDark) {
        root.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        root.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }

      return newDark;
    });
  };

  return (
    <div>
      {dark ? (
        <img src={darkMode} onClick={toggleTheme} className="w-15 cursor-pointer" />
      ) : (
        <img src={lightMode} onClick={toggleTheme} className="w-15 cursor-pointer" />
      )}
    </div>
  );
}
