"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import Link from "next/link";

import { getPixelScale, usePixelScene } from "@/components/pixel/usePixelScene";

import { drawStudio, STUDIO_HEIGHT, STUDIO_WIDTH } from "@/lib/pixel/studio";
import { usePortfolio } from "@/providers/PortfolioProvider";

import type { ViewId } from "@/data/tracks";

/* =========================================================
   STUDIO SCENE
   Hero illustration. Each floor links to the work done there,
   and the theme switches it between day and night.
========================================================= */

type StudioSceneProps = {
  view: ViewId;
};

export default function StudioScene({ view }: StudioSceneProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [width, setWidth] = useState<number>();

  const { theme } = usePortfolio();

  const draw = useCallback(
    (time: number, frame: number) => {
      const ctx = canvasRef.current?.getContext("2d");

      if (ctx) drawStudio(ctx, { view, night: theme === "dark", time, frame });
    },
    [view, theme],
  );

  usePixelScene(canvasRef, draw);

  useEffect(() => {
    const frame = frameRef.current;

    if (!frame) return;

    const observer = new ResizeObserver(([entry]) => {
      setWidth(
        STUDIO_WIDTH * getPixelScale(entry.contentRect.width, STUDIO_WIDTH),
      );
    });

    observer.observe(frame);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className="studio">
      <div className="studio-stage" style={{ width }}>
        <canvas
          ref={canvasRef}
          width={STUDIO_WIDTH}
          height={STUDIO_HEIGHT}
          role="img"
          aria-label="Pixel art of a two-storey Bangkok shophouse. A design studio is upstairs and a code room is downstairs."
        />

        <Link href="/design" className="studio-floor studio-floor--design">
          <span>UX/UI work</span>
        </Link>

        <Link href="/frontend" className="studio-floor studio-floor--frontend">
          <span>Frontend work</span>
        </Link>
      </div>
    </div>
  );
}
