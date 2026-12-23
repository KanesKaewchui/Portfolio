"use client";

import { useState, type PointerEvent } from "react";

import Image from "next/image";
import Link from "next/link";
import { flushSync } from "react-dom";

import ProjectMockup from "@/components/home/ProjectMockup";
import PixelIcon from "@/components/pixel/PixelIcon";
import Reveal from "@/components/ui/Reveal";

import {
  disciplineLabels,
  getOtherProjects,
  getViewProjects,
  tracks,
  type TrackWorkProject,
  type ViewId,
} from "@/data/tracks";
import { messages } from "@/i18n";

/* =========================================================
   SELECTED WORK SECTION
========================================================= */

type SelectedWorkSectionProps = {
  view: ViewId;
  onViewChange: (view: ViewId) => void;
};

const FILTERS: readonly { id: ViewId; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "design", label: disciplineLabels.design },
  { id: "frontend", label: disciplineLabels.frontend },
];

export default function SelectedWorkSection({
  view,
  onViewChange,
}: SelectedWorkSectionProps) {
  const t = messages.en.work;
  const featuredWorks = getViewProjects(view);
  const otherWorks = getOtherProjects(view);
  const { also } = tracks[view];

  const showAll = () => {
    /* Render the longer list first, or the scroll lands in the wrong place */
    flushSync(() => onViewChange("all"));
    document.getElementById("work")?.scrollIntoView();
  };

  return (
    <section id="work" className="section site-shell">
      {/* =====================================================
          SECTION HEADING AND FILTER
      ===================================================== */}

      <div className="section-heading work-heading">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>

          <h2>{t.title}</h2>
        </div>

        <div className="work-filter" role="group" aria-label="Filter work">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={view === filter.id}
              onClick={() => onViewChange(filter.id)}>
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status">
        {featuredWorks.length} featured projects shown
      </p>

      {/* =====================================================
          FEATURED WORK
      ===================================================== */}

      <nav className="case-index" aria-label="Projects on this page">
        {featuredWorks.map((project, index) => (
          <a key={project.slug} href={`#case-${project.slug}`}>
            <span className="case-index-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="case-index-title">{project.title}</span>
            <span className="case-index-meta">
              {project.disciplines.map((id) => disciplineLabels[id]).join(" + ")}
            </span>
          </a>
        ))}
      </nav>

      <div className="featured-work">
        {featuredWorks.map((project, index) => (
          <FeaturedProject
            key={project.slug}
            project={project}
            index={index}
            view={view}
            exploreLabel={t.exploreProject}
          />
        ))}
      </div>

      {/* =====================================================
          THE OTHER DISCIPLINE
          Kept short so a focused view stays focused
      ===================================================== */}

      {also && otherWorks.length > 0 && (
        <aside className="also-work">
          <div>
            <h3>{also.title}</h3>

            <p>{also.body}</p>
          </div>

          <ul>
            {otherWorks.map((project) => (
              <li key={project.slug}>
                <span>{project.title}</span>
                <span>{project.subtitle}</span>
              </li>
            ))}
          </ul>

          <button type="button" className="button button--ghost" onClick={showAll}>
            Show all work
          </button>
        </aside>
      )}
    </section>
  );
}

/* =========================================================
   TYPES
========================================================= */

type FeaturedProjectProps = {
  project: TrackWorkProject;
  index: number;
  view: ViewId;
  exploreLabel: string;
};

/* =========================================================
   FEATURED PROJECT
========================================================= */

function FeaturedProject({
  project,
  index,
  view,
  exploreLabel,
}: FeaturedProjectProps) {
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);

  const { slug, title, subtitle, summary, year, tone, disciplines } = project;

  /* A focused view shows only the evidence that matters to it */
  const showsDesign = view !== "frontend" && disciplines.includes("design");
  const showsCode = view !== "design" && disciplines.includes("frontend");

  /* The three layouts repeat down the page */
  const layout = (index % 3) + 1;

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

  /* The steps before the final screens */
  const processSteps = (project.process ?? [])
    .filter((step) => !/final/i.test(step.title))
    .sort((a, b) => processRank(a.title) - processRank(b.title))
    .slice(0, 4);

  /* Live sites sit in a browser frame with their address */
  const browserAddress =
    showsCode && websiteLink?.type === "website"
      ? websiteLink.href.replace(/^https?:\/\//, "").replace(/\/$/, "")
      : undefined;

  /* A "View case" label follows the pointer */
  const followPointer = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse") return;

    const box = event.currentTarget.getBoundingClientRect();

    setCursor({ x: event.clientX - box.left, y: event.clientY - box.top });
  };

  return (
    <Reveal delay={index * 60}>
      <article
        id={`case-${slug}`}
        className={`featured-project featured-project--${layout}`}>
        {/* =================================================
            PROJECT CONTENT
        ================================================= */}

        <div className="project-copy">
          {/* ---------------------------------------------
              META
          --------------------------------------------- */}

          <p className="project-meta">
            {projectNumber}

            {disciplines.map((id) => (
              <span key={id} className={`discipline discipline--${id}`}>
                {disciplineLabels[id]}
              </span>
            ))}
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

          {project.outcome && (
            <p className="project-outcome">
              <span>Outcome</span>
              {project.outcome}
            </p>
          )}

          {showsCode && project.snippet && (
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
                <PixelIcon name="arrow-up-right" />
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
                  <PixelIcon name="arrow-up-right" />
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
                  <PixelIcon name="arrow-up-right" />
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
          onPointerLeave={() => setCursor(null)}>
          <span className="project-frame">
            {browserAddress && (
              <span className="project-browser-bar" aria-hidden="true">
                <span className="window-dots">
                  <i />
                  <i />
                  <i />
                </span>

                <span className="project-browser-address">
                  {browserAddress}
                </span>
              </span>
            )}

            <ProjectVisual project={project} />
          </span>

          {showsDesign && project.highlights?.length ? (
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

          <span
            className={`project-cursor${cursor ? " is-visible" : ""}`}
            style={
              cursor
                ? { transform: `translate(${cursor.x}px, ${cursor.y}px)` }
                : undefined
            }
            aria-hidden="true">
            {hasCaseStudy ? "View case" : "Visit site"} <PixelIcon name="arrow-up-right" />
          </span>
        </Link>

        {showsDesign && hasCaseStudy && processSteps.length > 0 && (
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
