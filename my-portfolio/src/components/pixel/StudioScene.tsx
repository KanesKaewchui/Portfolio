"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import Link from "next/link";

import {
  getPixelScale,
  usePixelScene,
  type DrawFrame,
} from "@/components/pixel/usePixelScene";

import {
  advanceStudio,
  createStudioState,
  drawStudio,
  STUDIO_HEIGHT,
  STUDIO_WIDTH,
  type StudioState,
} from "@/lib/pixel/studio";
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

  /* Outlives a change of view, so the person walks over from where they are */
  const stateRef = useRef<StudioState | null>(null);

  const draw = useCallback<DrawFrame>(
    ({ time, frame, still }) => {
      const ctx = canvasRef.current?.getContext("2d");

      if (!ctx) return;

      const state =
        stateRef.current && !still
          ? advanceStudio(stateRef.current, view, time)
          : createStudioState(view, time);

      stateRef.current = state;
      drawStudio(ctx, state, { night: theme === "dark", time, frame });

      return state.responding;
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

        <Link
          href="/design"
          scroll={false}
          className="studio-floor studio-floor--design">
          <span>UX/UI work</span>
        </Link>

        <Link
          href="/frontend"
          scroll={false}
          className="studio-floor studio-floor--frontend">
          <span>Frontend work</span>
        </Link>
      </div>
    </div>
  );
}
