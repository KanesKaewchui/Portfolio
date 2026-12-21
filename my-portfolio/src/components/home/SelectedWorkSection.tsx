"use client";

import { useState, type PointerEvent } from "react";

import Image from "next/image";
import Link from "next/link";

import ProjectMockup from "@/components/home/ProjectMockup";
import Reveal from "@/components/ui/Reveal";

import {
  getTrackProjects,
  type TrackId,
  type TrackWorkProject,
} from "@/data/tracks";
import { messages } from "@/i18n";

/* =========================================================
   SELECTED WORK SECTION
========================================================= */

type SelectedWorkSectionProps = {
  track: TrackId;
};

export default function SelectedWorkSection({
  track,
}: SelectedWorkSectionProps) {
  const t = messages.en.work;
  const featuredWorks = getTrackProjects(track);

  return (
    <section id="work" className="section site-shell">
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
          FEATURED WORK
      ===================================================== */}

      {track === "design" && (
        <nav className="case-index" aria-label="Case studies on this page">
          {featuredWorks.map((project, index) => (
            <a key={project.slug} href={`#case-${project.slug}`}>
              <span className="case-index-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="case-index-title">{project.title}</span>
              <span className="case-index-meta">
                {project.platform ?? project.category}
              </span>
            </a>
          ))}
        </nav>
      )}

      <div className="featured-work">
        {featuredWorks.map((project, index) => (
          <FeaturedProject
            key={project.slug}
            project={project}
            index={index}
            track={track}
            exploreLabel={t.exploreProject}
          />
        ))}
      </div>
    </section>
  );
}

/* =========================================================
   TYPES
========================================================= */

type FeaturedProjectProps = {
  project: TrackWorkProject;
  index: number;
  track: TrackId;
  exploreLabel: string;
};

/* =========================================================
   FEATURED PROJECT
========================================================= */

function FeaturedProject({
  project,
  index,
  track,
  exploreLabel,
}: FeaturedProjectProps) {
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number } | null>(null);

  const { slug, title, subtitle, summary, category, year, tone } = project;

  const projectNumber = String(index + 1).padStart(2, "0");

  const hasCaseStudy = Boolean(project.overview);
  const figmaLink = project.links?.find(
    (link) => link.type === "prototype" && link.href,
  );
  const websiteLink = project.links?.find(
    (link) => (link.type === "website" || link.type === "source") && link.href,
  );
  const projectHref = hasCaseStudy ? `/work/${slug}` : websiteLink?.href;

  if (!projectHref) {
    throw new Error(
      `Featured project ${slug} needs a case study or website link`,
    );
  }

  const primaryLabel = hasCaseStudy
    ? exploreLabel
    : (websiteLink?.label ?? "Visit live site");

  /* /design shows the steps before the final screens */
  const processSteps = (project.process ?? [])
    .filter((step) => !/final/i.test(step.title))
    .sort((a, b) => processRank(a.title) - processRank(b.title))
    .slice(0, 4);

  /* /frontend shows the visual in a browser frame with its address */
  const browserAddress = websiteLink
    ? websiteLink.href.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `/work/${slug}`;

  /* /design shows a "View case" label that follows the pointer */
  /* /frontend tilts the browser frame toward the pointer */
  const followPointer = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse") return;

    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;

    if (track === "design") {
      setCursor({ x, y });
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setTilt({ x: x / box.width - 0.5, y: y / box.height - 0.5 });
  };

  const resetPointer = () => {
    setCursor(null);
    setTilt(null);
  };

  return (
    <Reveal delay={index * 60}>
      <article
        id={`case-${slug}`}
        className={`featured-project featured-project--${index + 1}`}>
        {/* =================================================
            PROJECT CONTENT
        ================================================= */}

        <div className="project-copy">
          {/* ---------------------------------------------
              META
          --------------------------------------------- */}

          <p className="project-meta">
            {projectNumber}
            {" — "}
            {category}
            {year && ` / ${year}`}
          </p>

          {/* ---------------------------------------------
              TITLE
          --------------------------------------------- */}

          <h3>{title}</h3>

          <h4>{subtitle}</h4>

          {/* ---------------------------------------------
              SUMMARY
          --------------------------------------------- */}

          <p>{summary}</p>

          {project.highlights?.length ? (
            <ul className="project-highlights" aria-label="Project highlights">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          ) : null}

          {track === "design" && (
            <dl className="project-facts">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>

              {project.platform && (
                <div>
                  <dt>Platform</dt>
                  <dd>{project.platform}</dd>
                </div>
              )}

              {year && (
                <div>
                  <dt>Year</dt>
                  <dd>{year}</dd>
                </div>
              )}
            </dl>
          )}

          {track === "design" && project.outcome && (
            <p className="project-outcome">
              <span>Outcome</span>
              {project.outcome}
            </p>
          )}

          {track === "frontend" && project.snippet && (
            <details className="project-snippet">
              <summary>
                <span>View code</span>
                <span className="project-snippet-file">
                  {project.snippet.file}
                </span>
              </summary>

              <pre>
                <code>{project.snippet.code}</code>
              </pre>
            </details>
          )}

          {/* ---------------------------------------------
              PROJECT LINK
          --------------------------------------------- */}

          <div className="project-links">
            <Link
              href={projectHref}
              className="project-link"
              target={hasCaseStudy ? undefined : "_blank"}
              rel={hasCaseStudy ? undefined : "noreferrer"}>
              <span className="project-link-label">{primaryLabel}</span>

              <span className="project-link-icon" aria-hidden="true">
                ↗
              </span>
            </Link>

            {figmaLink && (
              <a
                href={figmaLink.href}
                target="_blank"
                rel="noreferrer"
                className="project-link">
                <span className="project-link-label">{figmaLink.label}</span>

                <span className="project-link-icon" aria-hidden="true">
                  ↗
                </span>
              </a>
            )}

            {hasCaseStudy && websiteLink && (
              <a
                href={websiteLink.href}
                target="_blank"
                rel="noreferrer"
                className="project-link">
                <span className="project-link-label">{websiteLink.label}</span>

                <span className="project-link-icon" aria-hidden="true">
                  ↗
                </span>
              </a>
            )}
          </div>
        </div>

        {/* =================================================
            PROJECT VISUAL
        ================================================= */}

        <Link
          href={projectHref}
          className={`project-visual project-visual--${tone}`}
          target={hasCaseStudy ? undefined : "_blank"}
          rel={hasCaseStudy ? undefined : "noreferrer"}
          aria-label={`${primaryLabel} ${title}`}
          onPointerMove={followPointer}
          onPointerLeave={resetPointer}
          style={
            tilt
              ? {
                  transform: `perspective(1400px) rotateX(${(-tilt.y * 5).toFixed(2)}deg) rotateY(${(tilt.x * 6).toFixed(2)}deg)`,
                }
              : undefined
          }>
          {track === "frontend" && (
            <span className="project-browser-bar" aria-hidden="true">
              <span className="project-browser-dots">
                <i />
                <i />
                <i />
              </span>

              <span className="project-browser-address">{browserAddress}</span>
            </span>
          )}

          <ProjectVisual project={project} />

          {track === "design" && project.highlights?.length ? (
            <span className="project-pins" aria-hidden="true">
              {project.highlights.slice(0, 3).map((highlight, pinIndex) => (
                <span
                  key={highlight}
                  className={`project-pin project-pin--${pinIndex + 1}`}>
                  <b>{pinIndex + 1}</b>
                  {highlight}
                </span>
              ))}
            </span>
          ) : null}

          {track === "design" && (
            <span
              className={`project-cursor${cursor ? " is-visible" : ""}`}
              style={
                cursor
                  ? { transform: `translate(${cursor.x}px, ${cursor.y}px)` }
                  : undefined
              }
              aria-hidden="true">
              {hasCaseStudy ? "View case" : "Visit site"} ↗
            </span>
          )}
        </Link>

        {track === "design" && hasCaseStudy && processSteps.length > 0 && (
          <div className="project-process">
            <p className="project-process-label">Behind the screens</p>

            <ol>
              {processSteps.map((step, stepIndex) => (
                <li key={step.title}>
                  <Link href={`/work/${slug}#process`}>
                    <span className="project-process-thumb">
                      <Image
                        src={step.image}
                        alt=""
                        width={480}
                        height={300}
                        sizes="(max-width: 767px) 45vw, 22vw"
                      />
                    </span>

                    <span className="project-process-step">
                      <b>{String(stepIndex + 1).padStart(2, "0")}</b>
                      {step.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        )}
      </article>
    </Reveal>
  );
}

/* =========================================================
   PROCESS ORDER
   Puts process steps in the order a design moves through
========================================================= */

const PROCESS_ORDER = [
  "architecture",
  "structure",
  "flow",
  "journey",
  "wireframe",
  "visual",
  "implementation",
];

function processRank(title: string) {
  const lower = title.toLowerCase();
  const rank = PROCESS_ORDER.findIndex((word) => lower.includes(word));

  return rank === -1 ? PROCESS_ORDER.length : rank;
}

/* =========================================================
   PROJECT VISUAL
========================================================= */

type ProjectVisualProps = {
  project: TrackWorkProject;
};

function ProjectVisual({ project }: ProjectVisualProps) {
  const { title, cover, visualType } = project;

  /* ---------------------------------------------------------
     PROJECT COVER
  --------------------------------------------------------- */

  if (cover) {
    return (
      <Image
        src={cover}
        alt={title}
        width={1600}
        height={1000}
        sizes="
          (max-width: 767px) 100vw,
          (max-width: 1199px) 90vw,
          60vw
        "
        className="project-cover-image"
      />
    );
  }

  /* ---------------------------------------------------------
     GENERATED MOCKUP
  --------------------------------------------------------- */

  if (visualType) {
    return <ProjectMockup kind={visualType} />;
  }

  /* ---------------------------------------------------------
     FALLBACK
  --------------------------------------------------------- */

  return <span className="project-cover-fallback">{title}</span>;
}
