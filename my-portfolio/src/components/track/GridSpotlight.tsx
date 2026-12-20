"use client";

import { useEffect, useRef } from "react";

/* =========================================================
   GRID SPOTLIGHT
   /frontend: a brighter patch of the background grid follows
   the pointer. Mouse only; nothing moves on its own.
========================================================= */

export default function GridSpotlight() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;

    if (
      !node ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    let frame = 0;

    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        node.style.setProperty("--spot-x", `${event.clientX}px`);
        node.style.setProperty("--spot-y", `${event.clientY}px`);
        node.classList.add("is-active");
      });
    };

    const leave = () => node.classList.remove("is-active");

    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <div ref={ref} className="grid-spotlight" aria-hidden="true" />;
}
