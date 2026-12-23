"use client";

import PixelIcon from "@/components/pixel/PixelIcon";

import { usePortfolio } from "@/providers/PortfolioProvider";

/* =========================================================
   THEME TOGGLE
========================================================= */

export default function ThemeToggle() {
  const { theme, setTheme } = usePortfolio();

  /* =======================================================
     THEME STATE
  ======================================================= */

  const isLightTheme = theme === "light";

  const nextTheme = isLightTheme ? "dark" : "light";

  /* =======================================================
     HANDLER
  ======================================================= */

  const handleToggleTheme = () => {
    setTheme(nextTheme);
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleToggleTheme}
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}>
      <PixelIcon name={isLightTheme ? "moon" : "sun"} />
    </button>
  );
}
