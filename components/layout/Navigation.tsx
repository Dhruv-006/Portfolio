"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { profile } from "@/data/profile";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  // Track scroll position for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );

    NAV_LINKS.forEach((link) => {
      const el = document.querySelector(link.href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Close menu on Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  // Focus first link when menu opens
  useEffect(() => {
    if (menuOpen) {
      setTimeout(() => firstLinkRef.current?.focus(), 100);
    }
  }, [menuOpen]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setMenuOpen(false);
      const el = document.querySelector(href);
      if (!el) return;

      const lenis = (window as unknown as { __lenis?: { scrollTo: (target: Element | string, options?: Record<string, unknown>) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo(el, { offset: -70, duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  return (
    <>
      {/* ===== DESKTOP NAV ===== */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 hidden lg:flex flex-row justify-between items-center transition-all duration-500 print:hidden ${
          isScrolled
            ? "bg-[var(--color-bg)]/90 backdrop-blur-md border-b border-[var(--color-border)] py-4 px-8"
            : "bg-transparent py-6 px-8"
        }`}
        aria-label="Main navigation"
      >
        {/* Left: Name + Sanskrit signature */}
        <a
          href="#top"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm"
          aria-label="Back to top"
        >
          <span className="font-sans text-base font-semibold tracking-tight text-[var(--color-ink)]">
            Dhruv Tapaniya
          </span>
          <span className="font-devanagari text-xs text-[var(--color-ink-muted)] opacity-60 group-hover:opacity-100 transition-opacity">
            ॥ श्री ॥
          </span>
        </a>

        {/* Right: Nav links + Resume */}
        <ul className="flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`font-sans text-sm tracking-wide transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm px-1 py-1 ${
                    isActive
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
          <li>
            <a
              href={profile.resumeUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm tracking-wide text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm px-1 py-1 inline-flex items-center gap-1"
            >
              Resume
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                className="opacity-50"
                aria-hidden="true"
              >
                <path
                  d="M3.5 2H10V8.5M10 2L2 10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </li>
        </ul>
      </nav>

      {/* ===== MOBILE NAV ===== */}
      {/* Mobile top bar */}
      <div
        className={`fixed top-0 left-0 w-full z-50 lg:hidden flex items-center justify-between transition-all duration-500 print:hidden ${
          isScrolled
            ? "bg-[var(--color-bg)]/90 backdrop-blur-md border-b border-[var(--color-border)] py-3 px-4"
            : "bg-transparent py-4 px-4"
        }`}
      >
        <a
          href="#top"
          className="font-sans text-sm font-semibold tracking-tight text-[var(--color-ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-sm"
          aria-label="Back to top"
        >
          Dhruv Tapaniya
        </a>

        <button
          ref={hamburgerRef}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center justify-center w-10 h-10 rounded-md text-[var(--color-ink)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
        >
          <div className="relative w-5 h-4 flex flex-col justify-between">
            <span
              className={`block w-full h-[1.5px] bg-current transform transition-all duration-300 origin-center ${
                menuOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block w-full h-[1.5px] bg-current transition-all duration-300 ${
                menuOpen ? "opacity-0 scale-x-0" : "opacity-100"
              }`}
            />
            <span
              className={`block w-full h-[1.5px] bg-current transform transition-all duration-300 origin-center ${
                menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Fullscreen mobile menu */}
      <div
        id="mobile-nav"
        ref={menuRef}
        className={`fixed inset-0 z-[55] lg:hidden flex flex-col items-center justify-center transition-all duration-500 print:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        role="dialog"
        aria-modal={menuOpen}
        aria-label="Navigation menu"
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-[var(--color-night)]/95 backdrop-blur-xl transition-opacity duration-500 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />

        {/* Nav links */}
        <nav className="relative z-10 flex flex-col items-center gap-2">
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                ref={idx === 0 ? firstLinkRef : undefined}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`py-3 px-8 min-h-[48px] min-w-[200px] text-center font-sans text-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-lg ${
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                } ${
                  isActive
                    ? "text-[var(--color-accent)]"
                    : "text-[var(--color-night-text)]"
                }`}
                style={{
                  transitionDelay: menuOpen ? `${idx * 60}ms` : "0ms",
                }}
                tabIndex={menuOpen ? 0 : -1}
              >
                {link.label}
              </a>
            );
          })}

          {/* Resume link in mobile menu */}
          <a
            href={profile.resumeUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className={`py-3 px-8 min-h-[48px] min-w-[200px] text-center font-sans text-xl text-[var(--color-night-text)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-lg inline-flex items-center justify-center gap-2 ${
              menuOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
            style={{
              transitionDelay: menuOpen
                ? `${NAV_LINKS.length * 60}ms`
                : "0ms",
            }}
            tabIndex={menuOpen ? 0 : -1}
          >
            Resume
            <svg
              width="14"
              height="14"
              viewBox="0 0 12 12"
              fill="none"
              className="opacity-50"
              aria-hidden="true"
            >
              <path
                d="M3.5 2H10V8.5M10 2L2 10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </nav>
      </div>
    </>
  );
}
