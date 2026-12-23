"use client";

import { useState } from "react";

import PixelIcon from "@/components/pixel/PixelIcon";
import SkylineScene from "@/components/pixel/SkylineScene";

import { siteConfig } from "@/config/site";
import { disciplineLabels, tracks, type TrackId, type ViewId } from "@/data/tracks";
import { messages } from "@/i18n";

/* =========================================================
   CONTACT SECTION
========================================================= */

type ContactSectionProps = {
  view: ViewId;
};

export default function ContactSection({ view }: ContactSectionProps) {
  const t = messages.en.contact;
  const { contact } = tracks[view];

  /* The home page offers both CVs, the focused views only their own */
  const resumes: readonly TrackId[] =
    view === "all" ? ["design", "frontend"] : [view];

  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle",
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  const socialLinks = [
    {
      label: "LinkedIn",
      href: siteConfig.social.linkedin,
    },
    {
      label: "GitHub",
      href: siteConfig.social.github,
    },
  ] as const;

  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner site-shell">
        {/* =================================================
            TOP LINE
        ================================================= */}

        <div className="contact-topline">
          <p>{t.eyebrow}</p>
        </div>

        {/* =================================================
            MAIN GRID
        ================================================= */}

        <div className="contact-grid">
          <div className="contact-main">
            <h2 className="contact-title">
              {contact.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>

            <div className="contact-accent" aria-hidden="true">
              <span />
              <span />
            </div>

            <p className="contact-note">{contact.note}</p>

            {contact.availability && (
              <p className="contact-availability">
                <span aria-hidden="true" />
                {contact.availability}
              </p>
            )}

            <div className="contact-cvs">
              {resumes.map((resume) => (
                <a
                  key={resume}
                  className="contact-cv"
                  href={siteConfig.resumes[resume]}
                  target="_blank"
                  rel="noreferrer">
                  {view === "all"
                    ? `${disciplineLabels[resume]} CV`
                    : "Download CV"}
                  <PixelIcon name="download" />
                </a>
              ))}
            </div>
          </div>

          <aside className="contact-meta">
            <div className="contact-email">
              <span className="contact-label">{t.emailLabel}</span>

              <a className="email-link" href={`mailto:${siteConfig.email}`}>
                <span className="email-link-text">{siteConfig.email}</span>

                <span className="email-link-icon" aria-hidden="true">
                  <PixelIcon name="arrow-up-right" />
                </span>
              </a>
              <button
                type="button"
                className="copy-email-button"
                onClick={copyEmail}
                aria-label="Copy email address">
                {copyStatus === "copied"
                  ? "Copied"
                  : copyStatus === "failed"
                    ? "Try again"
                    : "Copy email"}
              </button>
              <span className="sr-only" role="status">
                {copyStatus === "copied"
                  ? "Email address copied"
                  : copyStatus === "failed"
                    ? "Could not copy email address"
                    : ""}
              </span>
            </div>

            <div className="social-links">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer">
                  {link.label}

                  <span aria-hidden="true">
                    <PixelIcon name="arrow-up-right" />
                  </span>
                </a>
              ))}
            </div>
          </aside>
        </div>
      </div>

      <SkylineScene />
    </section>
  );
}
