"use client";

import { useEffect, type RefObject } from "react";

/* =========================================================
   USE PIXEL SCENE
   Draws a scene at a low frame rate while it is on screen.
   Visitors who prefer reduced motion get one still frame.
========================================================= */

const FPS = 8;

export type DrawFrame = (time: number, frame: number) => void;

export function usePixelScene(
  ref: RefObject<HTMLElement | null>,
  draw: DrawFrame,
) {
  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let timer: number | undefined;
    let visible = false;

    const stop = () => {
      window.clearInterval(timer);
      timer = undefined;
    };

    const update = () => {
      stop();

      if (visible && !document.hidden && !motion.matches) {
        timer = window.setInterval(() => {
          frame += 1;
          draw(frame / FPS, frame);
        }, 1000 / FPS);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    draw(0, 0);
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, [ref, draw]);
}

/* Largest size that keeps every art pixel a whole number of screen pixels */
export function getPixelScale(available: number, artWidth: number) {
  const ratio = window.devicePixelRatio || 1;

  return Math.max(1, Math.floor((available * ratio) / artWidth)) / ratio;
}
