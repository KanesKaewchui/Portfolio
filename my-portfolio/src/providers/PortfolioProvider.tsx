"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { usePathname } from "next/navigation";

import { isTrackId, type TrackId } from "@/data/tracks";

/* =========================================================
   TYPES
========================================================= */

type Theme = "light" | "dark";

type PortfolioContextValue = {
  theme: Theme;

  setTheme: (theme: Theme) => void;

  /* Role page the visitor is on, or came from when reading a case study */
  track: TrackId | null;
};

type PortfolioProviderProps = {
  children: ReactNode;
};

/* =========================================================
   CONSTANTS
========================================================= */

const THEME_STORAGE_KEY = "portfolio-theme";

const TRACK_STORAGE_KEY = "portfolio-track";

const DEFAULT_THEME: Theme = "light";

/* =========================================================
   HELPERS
========================================================= */

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

/* =========================================================
   CONTEXT
========================================================= */

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

/* =========================================================
   PORTFOLIO PROVIDER
========================================================= */

export function PortfolioProvider({ children }: PortfolioProviderProps) {
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);

  const pathname = usePathname();

  const pageTrack = pathname.slice(1);

  const [lastTrack, setLastTrack] = useState<TrackId | null>(null);

  const track = isTrackId(pageTrack)
    ? pageTrack
    : pathname.startsWith("/work/")
      ? lastTrack
      : null;

  /* =======================================================
     REMEMBER ROLE PAGE
  ======================================================= */

  useEffect(() => {
    if (isTrackId(pageTrack)) {
      sessionStorage.setItem(TRACK_STORAGE_KEY, pageTrack);
      setLastTrack(pageTrack);

      return;
    }

    if (pathname === "/") {
      sessionStorage.removeItem(TRACK_STORAGE_KEY);
      setLastTrack(null);

      return;
    }

    const savedTrack = sessionStorage.getItem(TRACK_STORAGE_KEY);

    setLastTrack(isTrackId(savedTrack) ? savedTrack : null);
  }, [pathname, pageTrack]);

  /* =======================================================
     INITIAL SETTINGS
  ======================================================= */

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    /* -------------------------------------------------------
       THEME
    ------------------------------------------------------- */

    const systemTheme: Theme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";

    /* The frontend page opens in its dark editor look unless the visitor chose a theme */
    const defaultTheme: Theme =
      window.location.pathname === "/frontend" ? "dark" : systemTheme;

    const nextTheme: Theme = isTheme(savedTheme) ? savedTheme : defaultTheme;

    /* -------------------------------------------------------
       UPDATE STATE
    ------------------------------------------------------- */

    setThemeState(nextTheme);

    /* -------------------------------------------------------
       UPDATE DOCUMENT
    ------------------------------------------------------- */

    document.documentElement.dataset.theme = nextTheme;

    document.documentElement.lang = "en";
  }, []);

  /* =======================================================
     SET THEME
  ======================================================= */

  const setTheme = useCallback((value: Theme) => {
    setThemeState(value);

    localStorage.setItem(THEME_STORAGE_KEY, value);

    document.documentElement.dataset.theme = value;
  }, []);

  /* =======================================================
     CONTEXT VALUE
  ======================================================= */

  const value = useMemo<PortfolioContextValue>(
    () => ({
      theme,
      setTheme,
      track,
    }),
    [theme, setTheme, track],
  );

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

/* =========================================================
   USE PORTFOLIO
========================================================= */

export function usePortfolio() {
  const context = useContext(PortfolioContext);

  if (!context) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }

  return context;
}
