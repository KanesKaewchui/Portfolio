"use client";

import { useEffect, useRef, type RefObject } from "react";

import {
  CAT_HEIGHT,
  CAT_SIT,
  CAT_STAND,
  CAT_STEP,
  CAT_WIDTH,
  getCatColors,
} from "@/lib/pixel/cat";
import { createPen } from "@/lib/pixel/pen";
import { usePortfolio } from "@/providers/PortfolioProvider";

/* =========================================================
   MENU CAT
   Sits on the header line under the section being read and
   walks over when that changes. It only moves in response to
   scrolling, and stays away while the roof cat is in view.
========================================================= */

/* Screen pixels per art pixel, also set in pixel.css */
const SCALE = 3;

/* Pixels a second, and the longest a walk may take in seconds */
const SPEED = 170;
const LONGEST_WALK = 0.9;

/* Pixels between two steps */
const STRIDE = 12;

type MenuCatProps = {
  navRef: RefObject<HTMLElement | null>;
  /* Id of the section being read, or null at the top of the page */
  section: string | null;
};

export default function MenuCat({ navRef, section }: MenuCatProps) {
  const { theme } = usePortfolio();

  const trackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  /* Null until the cat has been placed, so its first spot needs no walk */
  const xRef = useRef<number | null>(null);
  const facingLeftRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    const nav = navRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!track || !nav || !canvas || !ctx) return;

    const colors = getCatColors(theme === "dark");
    let request = 0;

    const place = (x: number, sprite: readonly string[]) => {
      xRef.current = x;
      canvas.style.transform = `translateX(${Math.round(x / SCALE) * SCALE}px)`;
      ctx.clearRect(0, 0, CAT_WIDTH, CAT_HEIGHT);
      createPen(ctx).sprite(sprite, colors, 0, 0, facingLeftRef.current);
    };

    const getTarget = () => {
      const link = nav.querySelector("[aria-current]");

      if (!link) return null;

      const { left, width } = link.getBoundingClientRect();
      const start = track.getBoundingClientRect().left;

      return left - start + (width - CAT_WIDTH * SCALE) / 2;
    };

    const walk = (from: number, to: number) => {
      const speed = Math.max(SPEED, Math.abs(to - from) / LONGEST_WALK);
      const direction = Math.sign(to - from);
      let last: number | undefined;
      let x = from;

      facingLeftRef.current = direction < 0;

      const move = (now: number) => {
        x += (direction * speed * (now - (last ?? now))) / 1000;
        last = now;

        if ((to - x) * direction <= 0) {
          place(to, CAT_SIT);
          return;
        }

        place(x, Math.floor(x / STRIDE) % 2 === 0 ? CAT_STAND : CAT_STEP);
        request = requestAnimationFrame(move);
      };

      request = requestAnimationFrame(move);
    };

    const target = getTarget();

    if (target === null) {
      /* It has jumped off, and comes back wherever the visitor stops next */
      xRef.current = null;
      return;
    }

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (xRef.current === null || still) place(target, CAT_SIT);
    else if (Math.abs(target - xRef.current) >= SCALE) walk(xRef.current, target);
    else place(target, CAT_SIT);

    /* The links move when the window is resized, so sit under them again */
    const handleResize = () => {
      const spot = getTarget();

      cancelAnimationFrame(request);
      if (spot !== null) place(spot, CAT_SIT);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener("resize", handleResize);
    };
  }, [navRef, section, theme]);

  return (
    <div
      ref={trackRef}
      className="menu-cat"
      data-visible={section !== null}
      aria-hidden="true">
      <canvas ref={canvasRef} width={CAT_WIDTH} height={CAT_HEIGHT} />
    </div>
  );
}
