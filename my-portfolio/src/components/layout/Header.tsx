"use client";

import { useState } from "react";

import Link from "next/link";

import ThemeToggle from "@/components/ui/ThemeToggle";

import { siteConfig } from "@/config/site";
import { messages } from "@/i18n";
import { usePortfolio } from "@/providers/PortfolioProvider";

/* =========================================================
   HEADER
========================================================= */

export default function Header() {
  const [open, setOpen] = useState(false);

  const t = messages.en;

  const { track } = usePortfolio();

  /* /design and /frontend keep their focus while the visitor moves around */
  const home = track ? `/${track}` : "/";

  /* The home page offers both CVs in its contact section */
  const resumePath = track ? siteConfig.resumes[track] : "/#contact";
  const resumeTarget = track ? "_blank" : undefined;

  /* =======================================================
     NAVIGATION DATA
  ======================================================= */

  const navItems = [
    { label: t.nav.work, href: `${home}#work` },
    { label: t.nav.about, href: `${home}#about` },
    { label: t.nav.experience, href: `${home}#experience` },
  ];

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
            DESKTOP NAVIGATION
        ================================================= */}

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* =================================================
            HEADER ACTIONS
        ================================================= */}

        <div className="header-actions">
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
