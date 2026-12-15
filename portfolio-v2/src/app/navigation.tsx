"use client";

import { Pointer, ThemeSwitch } from "../components/interactions";
import { useEffect, useRef, useState } from "react";

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "resume", label: "Résumé" },
  { id: "contact", label: "Contact" },
] as const;

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState("");
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setCompact(window.scrollY > 32);
      // Match the CSS anchor clearance, including after the header shrinks.
      const clearance =
        parseFloat(
          getComputedStyle(document.documentElement).scrollPaddingTop,
        ) || 0;
      const offset =
        Math.max(
          clearance,
          (header.current?.getBoundingClientRect().height ?? 64) + 24,
        ) + 2;
      let current = "";
      for (const { id } of links) {
        if (
          (document.getElementById(id)?.getBoundingClientRect().top ??
            Infinity) <= offset
        )
          current = id;
      }
      if (
        window.scrollY > 32 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 4
      )
        current = "contact";
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const desktop = window.matchMedia("(min-width: 40rem)");
    const resize = () => {
      if (desktop.matches) setOpen(false);
      schedule();
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    if (header.current) observer.observe(header.current);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header" data-compact={compact}>
      <div className="site-header-inner wrap">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center font-semibold"
          onClick={() => setOpen(false)}
        >
          Cedric<span className="text-accent">.dc</span>
        </a>
        <button
          ref={toggle}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        <nav
          id="site-navigation"
          aria-label="Main navigation"
          className="site-navigation"
          data-open={open}
        >
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={id === "contact" ? "nav-contact" : undefined}
              onClick={() => {
                setOpen(false);
                document.getElementById(id)?.focus({ preventScroll: true });
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <ThemeSwitch />
        <Pointer />
      </div>
    </header>
  );
}
