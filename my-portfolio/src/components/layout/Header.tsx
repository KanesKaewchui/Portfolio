"use client";

import { useState } from "react";

import Link from "next/link";

import ViewSwitch from "@/components/layout/ViewSwitch";
import ThemeToggle from "@/components/ui/ThemeToggle";

import { siteConfig } from "@/config/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { messages } from "@/i18n";
import { usePortfolio } from "@/providers/PortfolioProvider";

/* =========================================================
   HEADER
========================================================= */

const SECTIONS = ["work", "about", "experience", "contact"] as const;

export default function Header() {
  const [open, setOpen] = useState(false);

  const t = messages.en;

  const { track } = usePortfolio();

  const activeSection = useActiveSection(SECTIONS);

  /* /design and /frontend keep their focus while the visitor moves around */
  const home = track ? `/${track}` : "/";

  /* The home page offers both CVs in its contact section */
  const resumePath = track ? siteConfig.resumes[track] : "/#contact";
  const resumeTarget = track ? "_blank" : undefined;

  /* =======================================================
     NAVIGATION DATA
  ======================================================= */

  const navItems = SECTIONS.map((id) => ({
    id,
    label: t.nav[id],
    href: `${home}#${id}`,
  }));

  /* =======================================================
     HANDLERS
  ======================================================= */

  const toggleMenu = () => {
    setOpen((value) => !value);
  };

  const closeMenu = () => {
    setOpen(false);
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        {/* =================================================
            BRAND
        ================================================= */}

        <Link href={home} className="brand" aria-label="Kanes home">
          Kanes.
        </Link>

        {/* =================================================
            VIEW SWITCH
        ================================================= */}

        <ViewSwitch />

        {/* =================================================
            NAVIGATION AND ACTIONS
        ================================================= */}

        <div className="header-actions">
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                aria-current={item.id === activeSection ? "location" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle />

          <a
            className="resume-link"
            href={resumePath}
            target={resumeTarget}
            rel="noreferrer">
            {t.nav.resume}
          </a>

          {/* ---------------------------------------------
              MOBILE MENU BUTTON
          --------------------------------------------- */}

          <button
            type="button"
            className="mobile-menu-button"
            onClick={toggleMenu}
            aria-expanded={open}
            aria-controls="mobile-navigation">
            {open ? t.nav.close : t.nav.menu}
          </button>
        </div>
      </div>

      {/* ===================================================
          MOBILE NAVIGATION
      =================================================== */}

      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav site-shell"
          aria-label="Mobile navigation">
          <ViewSwitch onNavigate={closeMenu} />

          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}

          <a
            href={resumePath}
            target={resumeTarget}
            rel="noreferrer"
            onClick={closeMenu}>
            {t.nav.resume}
          </a>
        </nav>
      )}
    </header>
  );
}
