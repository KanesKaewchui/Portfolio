"use client";

import Image from "next/image";

import PixelIcon from "@/components/pixel/PixelIcon";
import Reveal from "@/components/ui/Reveal";

import {
  disciplineLabels,
  getMoreWork,
  type MoreWorkProject,
  type ViewId,
} from "@/data/tracks";
import { messages } from "@/i18n";

/* =========================================================
   MORE WORK SECTION
========================================================= */

type MoreWorkSectionProps = {
  view: ViewId;
};

export default function MoreWorkSection({ view }: MoreWorkSectionProps) {
  const t = messages.en.moreWork;
  const moreWork = getMoreWork(view);

  return (
    <section id="more-work" className="section site-shell">
      {/* =====================================================
          SECTION HEADING
      ===================================================== */}

      <div className="section-heading">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>

          <h2>{t.title}</h2>
        </div>

      </div>

      {/* =====================================================
          PROJECT GRID
      ===================================================== */}

      <div className={`more-work-grid more-work-grid--${moreWork.length}`}>
        {moreWork.map((project, index) => (
          <div
            key={project.title}
            className={`more-work-cell more-work-cell--${index + 1}`}>
            <Reveal delay={(index % 4) * 50}>
              <MoreWorkItem project={project} index={index} />
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   TYPES
========================================================= */

type MoreWorkItemProps = {
  project: MoreWorkProject;
  index: number;
};

/* =========================================================
   MORE WORK ITEM
========================================================= */

function MoreWorkItem({ project, index }: MoreWorkItemProps) {
  const className = [
    "more-work-item",
    `tone-${project.tone}`,
    project.href ? "more-work-item--linked" : "more-work-item--static",
  ].join(" ");

  const content = (
    <>
      <div className="more-work-visual">
        <Image
          src={project.image}
          alt={`${project.title} project`}
          width={1600}
          height={1000}
          sizes="
            (max-width: 767px) 100vw,
            (max-width: 1024px) 50vw,
            33vw
          "
          className="more-work-image"
        />

        <span className="more-work-number">{String(index + 1).padStart(2, "0")}</span>

        {project.href && (
          <span className="more-work-arrow" aria-hidden="true">
            <PixelIcon name="arrow-up-right" />
          </span>
        )}

        <span className="more-work-overlay" aria-hidden="true" />
      </div>

      <div className="more-work-info">
        <p className="more-work-discipline">
          {project.disciplines.map((id) => disciplineLabels[id]).join(" + ")}
        </p>

        <h3>{project.title}</h3>

        <p>{project.type}</p>
      </div>
    </>
  );

  if (project.href) {
    return (
      <a
        href={project.href}
        target={project.href.startsWith("/") ? undefined : "_blank"}
        rel={project.href.startsWith("/") ? undefined : "noreferrer"}
        className={className}
        aria-label={`View ${project.title}`}>
        {content}
      </a>
    );
  }

  return <article className={className}>{content}</article>;
}
