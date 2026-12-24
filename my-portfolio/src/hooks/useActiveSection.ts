"use client";

import { useEffect, useState } from "react";

import { usePathname } from "next/navigation";

/* =========================================================
   USE ACTIVE SECTION
   Id of the last section whose top has passed the upper part
   of the screen, or null above the first one
========================================================= */

/* Share of the screen height a section must reach to count */
const LINE = 0.35;

export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  const pathname = usePathname();

  useEffect(() => {
    let request = 0;

    const update = () => {
      const line = window.innerHeight * LINE;

      const passed = ids.filter((id) => {
        const section = document.getElementById(id);

        return section && section.getBoundingClientRect().top <= line;
      });

      setActive(passed.at(-1) ?? null);
    };

    const schedule = () => {
      cancelAnimationFrame(request);
      request = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(request);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids, pathname]);

  return active;
}
