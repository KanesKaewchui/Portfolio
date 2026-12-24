"use client";

import { useEffect, useRef, type RefObject } from "react";

/* =========================================================
   USE PIXEL SCENE
   Draws a scene at a low frame rate while it is on screen.
   Visitors who prefer reduced motion get one still frame.
========================================================= */

const FPS = 8;

/* Used while a scene reacts to the visitor, so the move looks smooth */
const ACTIVE_FPS = 30;

export type SceneTick = {
  /* Seconds since the scene started. Keeps counting when draw changes */
  time: number;
  /* Counts FPS times a second, whatever the drawing rate is */
  frame: number;
  /* True when nothing should animate */
  still: boolean;
};

/* Return true to be drawn at the higher rate until the next draw */
export type DrawFrame = (tick: SceneTick) => boolean | void;

export function usePixelScene(
  ref: RefObject<HTMLElement | null>,
  draw: DrawFrame,
) {
  const timeRef = useRef(0);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let visible = false;

    const render = () => {
      const time = timeRef.current;

      return draw({
        time,
        frame: Math.floor(time * FPS + 0.001),
        still: motion.matches,
      });
    };

    const run = () => {
      window.clearTimeout(timer);

      const active = render();

      if (!visible || document.hidden || motion.matches) return;

      const step = 1 / (active ? ACTIVE_FPS : FPS);

      timer = window.setTimeout(() => {
        timeRef.current += step;
        run();
      }, step * 1000);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });

    run();
    observer.observe(element);
    document.addEventListener("visibilitychange", run);
    motion.addEventListener("change", run);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", run);
      motion.removeEventListener("change", run);
    };
  }, [ref, draw]);
}

/* Largest size that keeps every art pixel a whole number of screen pixels */
export function getPixelScale(available: number, artWidth: number) {
  const ratio = window.devicePixelRatio || 1;

  return Math.max(1, Math.floor((available * ratio) / artWidth)) / ratio;
}
