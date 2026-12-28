"use client";

import Image from "next/image";
import Link from "next/link";

import PixelIcon from "@/components/pixel/PixelIcon";

import {
  disciplineLabels,
  getMoreWork,
  type MoreWorkProject,
  type TrackId,
} from "@/data/tracks";
import { messages } from "@/i18n";

/* =========================================================
   MORE WORK SECTION
========================================================= */

type MoreWorkSectionProps = {
  view: TrackId;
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
        <h2>{t.title}</h2>
      </div>

      {/* =====================================================
          PROJECT GRID
      ===================================================== */}

      <div className="more-work-grid">
        {moreWork.map((project) => (
          <div key={project.title} className="more-work-cell">
            <div>
              <MoreWorkItem project={project} />
            </div>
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
};

/* =========================================================
   MORE WORK ITEM
========================================================= */

function MoreWorkItem({ project }: MoreWorkItemProps) {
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

  /* Case studies open here, live sites in a new tab */
  if (project.href.startsWith("/")) {
    return (
      <Link
        href={project.href}
        className={className}
        aria-label={`View ${project.title}`}>
        {content}
      </Link>
    );
  }

  if (project.href) {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noreferrer"
        className={className}
        aria-label={`View ${project.title}`}>
        {content}
      </a>
    );
  }

  return <article className={className}>{content}</article>;
}
