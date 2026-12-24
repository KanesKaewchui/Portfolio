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

import type { TrackId, ViewId } from "@/data/tracks";
import { messages } from "@/i18n";

/* =========================================================
   STUDIO SCENE
   Hero illustration. Each floor links to the work done there,
   and the theme switches it between day and night.
========================================================= */

/* Picking a floor shows only its work, picking it again shows everything */
const FLOORS: readonly TrackId[] = ["design", "frontend"];

type StudioSceneProps = {
  view: ViewId;
};

export default function StudioScene({ view }: StudioSceneProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [width, setWidth] = useState<number>();

  const { theme } = usePortfolio();
  const { work } = messages.en;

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

        {FLOORS.map((floor) => (
          <Link
            key={floor}
            href={floor === view ? "/" : `/${floor}`}
            scroll={false}
            className={`studio-floor studio-floor--${floor}`}>
            <span>{floor === view ? work.showAll : work.titles[floor]}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
