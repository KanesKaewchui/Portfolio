"use client";

import { useRef, useState } from "react";

import Link from "next/link";

import MenuCat from "@/components/layout/MenuCat";
import ThemeToggle from "@/components/ui/ThemeToggle";

import { trackPaths } from "@/data/tracks";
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

  const navRef = useRef<HTMLElement | null>(null);

  const activeSection = useActiveSection(SECTIONS);

  /* =======================================================
     NAVIGATION DATA
  ======================================================= */

  const navItems = SECTIONS.map((id) => ({
    id,
    label: t.nav[id],
    href: `${trackPaths[track]}#${id}`,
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

        <Link href="/" className="brand" aria-label="Kanes home">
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
        </nav>
      )}
    </header>
  );
}
