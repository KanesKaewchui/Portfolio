"use client";

import { useRef, useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import MenuCat from "@/components/layout/MenuCat";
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

  const pathname = usePathname();

  const { track } = usePortfolio();

  const navRef = useRef<HTMLElement | null>(null);

  const activeSection = useActiveSection(SECTIONS);

  /* /design and /frontend keep their focus while the visitor moves around */
  const home = track ? `/${track}` : "/";

  /* On those two pages the wordmark is the way back to all the work */
  const brandHref = pathname.startsWith("/work/") ? home : "/";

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

        <Link href={brandHref} className="brand" aria-label="Kanes home">
          Kanes.
        </Link>

        {/* =================================================
            NAVIGATION AND ACTIONS
        ================================================= */}

        <div className="header-actions">
          <nav
            ref={navRef}
            className="desktop-nav"
            aria-label="Primary navigation">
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

        <MenuCat navRef={navRef} section={activeSection} />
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
