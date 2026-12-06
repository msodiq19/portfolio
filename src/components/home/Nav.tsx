"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Download } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = ["About", "Experience", "Projects", "Blog", "Contact"];

/*
  Nav is a client island because it tracks scroll position and the mobile menu.
  The links use real anchors and the global `scroll-behavior: smooth`, so no
  JavaScript is needed to move around the page.
*/
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <a href="#hero" className="nav-logo" onClick={() => setMenuOpen(false)}>
            SM.
          </a>

          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                {link === "Blog" ? (
                  <Link href="/blog">{link}</Link>
                ) : (
                  <a href={`#${link.toLowerCase()}`}>{link}</a>
                )}
              </li>
            ))}
          </ul>

          <div className="nav-cta">
            <ThemeToggle />
            <a
              href="mailto:muhammedsodiq2018@gmail.com"
              className="btn btn-ghost"
              style={{ fontSize: "13px", padding: "9px 18px" }}
            >
              <Mail size={14} /> Hire Me
            </a>
            <a
              href="/resume.pdf"
              download
              className="btn btn-primary"
              style={{ fontSize: "13px", padding: "9px 18px" }}
            >
              <Download size={14} /> Resume
            </a>
          </div>

          <button
            className={`hamburger ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((link) =>
          link === "Blog" ? (
            <Link key={link} href="/blog" onClick={() => setMenuOpen(false)}>
              {link}
            </Link>
          ) : (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          )
        )}
        <a href="mailto:muhammedsodiq2018@gmail.com" className="btn btn-primary">
          Hire Me
        </a>
        <ThemeToggle />
      </div>
    </>
  );
}
