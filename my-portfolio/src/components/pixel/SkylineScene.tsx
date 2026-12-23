"use client";

import { useCallback, useEffect, useRef } from "react";

import { usePixelScene } from "@/components/pixel/usePixelScene";

import { drawSkyline, SKYLINE_HEIGHT } from "@/lib/pixel/skyline";

/* =========================================================
   SKYLINE SCENE
   Decorative strip at the bottom of the contact section
========================================================= */

const SCALE = 3;

export default function SkylineScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastRef = useRef({ time: 0, frame: 0 });

  const draw = useCallback((time: number, frame: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    lastRef.current = { time, frame };

    if (canvas && ctx) drawSkyline(ctx, { width: canvas.width, time, frame });
  }, []);

  usePixelScene(canvasRef, draw);

  /* Resizing a canvas clears it, so draw the current frame again */
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas?.parentElement) return;

    const observer = new ResizeObserver(([entry]) => {
      canvas.width = Math.ceil(entry.contentRect.width / SCALE);
      canvas.style.width = `${canvas.width * SCALE}px`;
      draw(lastRef.current.time, lastRef.current.frame);
    });

    observer.observe(canvas.parentElement);

    return () => observer.disconnect();
  }, [draw]);

  return (
    <div className="skyline" aria-hidden="true">
      <canvas
        ref={canvasRef}
        height={SKYLINE_HEIGHT}
        style={{ height: SKYLINE_HEIGHT * SCALE }}
      />
    </div>
  );
}
