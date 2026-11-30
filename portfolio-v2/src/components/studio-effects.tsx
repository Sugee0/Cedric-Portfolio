"use client";

import { useEffect, useRef } from "react";

// Decorative enhancement only: static content and native links remain usable without JS.
export default function StudioEffects() {
  const halo = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = halo.current;
    if (!node) return;
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    function hide() { node?.removeAttribute("data-visible"); }
    function follow(event: PointerEvent) {
      if (!node || !media.matches || event.pointerType !== "mouse") { hide(); return; }
      node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      node.toggleAttribute("data-interactive", !!(event.target instanceof Element && event.target.closest("a, button, summary")));
      node.setAttribute("data-visible", "");
    }
    document.addEventListener("pointermove", follow, options);
    document.documentElement.addEventListener("pointerleave", hide, options);
    for (const event of ["keydown", "pointercancel", "visibilitychange"]) document.addEventListener(event, hide, options);
    window.addEventListener("blur", hide, options);
    window.addEventListener("scroll", hide, options);
    media.addEventListener("change", hide, options);
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 64rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const surfaces = Array.from(document.querySelectorAll<HTMLElement>("[data-studio-surface]"));
    let active: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;

    function reset() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      if (!active) return;
      active.removeAttribute("data-studio-active");
      for (const property of ["--studio-x", "--studio-y", "--studio-rx", "--studio-ry"]) active.style.removeProperty(property);
      active = null;
    }

    function paint() {
      frame = 0;
      if (!active || !media.matches) return;
      const bounds = active.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const u = Math.max(0, Math.min(1, (x - bounds.left) / bounds.width));
      const v = Math.max(0, Math.min(1, (y - bounds.top) / bounds.height));
      active.style.setProperty("--studio-x", (u * 100).toFixed(2) + "%");
      active.style.setProperty("--studio-y", (v * 100).toFixed(2) + "%");
      active.style.setProperty("--studio-rx", ((.5 - v) * 4).toFixed(2) + "deg");
      active.style.setProperty("--studio-ry", ((u - .5) * 4).toFixed(2) + "deg");
      active.setAttribute("data-studio-active", "true");
    }

    function move(event: PointerEvent) {
      if (!media.matches || event.pointerType !== "mouse") { reset(); return; }
      const surface = event.currentTarget as HTMLElement;
      if (active !== surface) { reset(); active = surface; }
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(paint);
    }

    function visibility() { if (document.hidden) reset(); }
    for (const surface of surfaces) {
      surface.addEventListener("pointermove", move, { passive: true });
      surface.addEventListener("pointerleave", reset);
      surface.addEventListener("pointercancel", reset);
      surface.addEventListener("focusin", reset);
    }
    media.addEventListener("change", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    return () => {
      reset();
      for (const surface of surfaces) {
        surface.removeEventListener("pointermove", move);
        surface.removeEventListener("pointerleave", reset);
        surface.removeEventListener("pointercancel", reset);
        surface.removeEventListener("focusin", reset);
      }
      media.removeEventListener("change", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  return <span ref={halo} aria-hidden="true" className="cursor-halo" />;
}
