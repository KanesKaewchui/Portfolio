"use client";

import Image from "next/image";
import Link from "next/link";

import Reveal from "@/components/ui/Reveal";

import { siteConfig } from "@/config/site";
import { messages } from "@/i18n";

/* =========================================================
   ROLE PATHS SECTION
   Home page entry points to /design and /frontend
========================================================= */

export default function RolePathsSection() {
  const t = messages.en.paths;

  return (
    <section id="work" className="section site-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>

          <h2>{t.title}</h2>
        </div>
      </div>

      <div className="role-paths">
        {t.items.map((item, index) => (
          <Reveal key={item.track} delay={index * 60}>
            <article className="role-path">
              <Link
                href={`/${item.track}`}
                className="role-path-visual"
                tabIndex={-1}
                aria-hidden="true">
                <Image
                  src={item.image}
                  alt=""
                  width={1600}
                  height={1000}
                  sizes="(max-width: 767px) 100vw, 50vw"
                />
              </Link>

              <h3>{item.title}</h3>

              <p>{item.body}</p>

              <div className="project-links">
                <Link href={`/${item.track}`} className="project-link">
                  <span className="project-link-label">{item.cta}</span>

                  <span className="project-link-icon" aria-hidden="true">
                    →
                  </span>
                </Link>

                <a
                  href={siteConfig.resumes[item.track]}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                  aria-label={`${t.downloadCv}: ${item.title}`}>
                  <span className="project-link-label">{t.downloadCv}</span>

                  <span className="project-link-icon" aria-hidden="true">
                    ↓
                  </span>
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
