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

import { isTrackId, trackPaths, type TrackId } from "@/data/tracks";

/* =========================================================
   TYPES
========================================================= */

type Theme = "light" | "dark";

type PortfolioContextValue = {
  theme: Theme;

  setTheme: (theme: Theme) => void;

  /* View the visitor is on, or came from when reading a case study */
  track: TrackId;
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

const DEFAULT_TRACK: TrackId = "design";

const TRACK_IDS: readonly TrackId[] = ["design", "frontend"];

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

  /* Null on pages that belong to no view, such as case studies */
  const pageTrack =
    TRACK_IDS.find((id) => trackPaths[id] === pathname) ?? null;

  const [lastTrack, setLastTrack] = useState<TrackId>(DEFAULT_TRACK);

  const track = pageTrack ?? lastTrack;

  /* =======================================================
     REMEMBER VIEW
  ======================================================= */

  useEffect(() => {
    if (pageTrack) {
      sessionStorage.setItem(TRACK_STORAGE_KEY, pageTrack);
      setLastTrack(pageTrack);

      return;
    }

    const savedTrack = sessionStorage.getItem(TRACK_STORAGE_KEY);

    setLastTrack(isTrackId(savedTrack) ? savedTrack : DEFAULT_TRACK);
  }, [pageTrack]);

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

    const nextTheme: Theme = isTheme(savedTheme) ? savedTheme : systemTheme;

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
