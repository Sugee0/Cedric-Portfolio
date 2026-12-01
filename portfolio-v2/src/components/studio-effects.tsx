"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { startInk } from "../lib/ink";

const key = "cedric-portfolio-ink";
const change = "portfolio-ink-change";
const reducedMotion = "(prefers-reduced-motion: reduce)";
const forcedColors = "(forced-colors: active)";
type Mode = "pending" | "on" | "off" | "system";
let tabPreference: "on" | "off" | null = null;

function getMode(): Mode {
  if (matchMedia(reducedMotion).matches || matchMedia(forcedColors).matches) return "system";
  if (tabPreference) return tabPreference;
  try { return localStorage.getItem(key) === "off" ? "off" : "on"; }
  catch { return "on"; }
}

function subscribe(notify: () => void) {
  const queries = [matchMedia(reducedMotion), matchMedia(forcedColors)];
  for (const query of queries) query.addEventListener("change", notify);
  window.addEventListener("storage", notify);
  window.addEventListener(change, notify);
  return () => {
    for (const query of queries) query.removeEventListener("change", notify);
    window.removeEventListener("storage", notify);
    window.removeEventListener(change, notify);
  };
}

const serverMode = (): Mode => "pending";

export default function StudioEffects() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const mode = useSyncExternalStore(subscribe, getMode, serverMode);
  const on = mode === "on";

  useEffect(() => {
    document.documentElement.dataset.ink = on ? "on" : "off";
    const stop = on && canvas.current ? startInk(canvas.current) : undefined;
    return () => { stop?.(); delete document.documentElement.dataset.ink; };
  }, [on]);

  function toggleInk() {
    const next = on ? "off" : "on";
    try { localStorage.setItem(key, next); tabPreference = null; }
    catch { tabPreference = next; }
    window.dispatchEvent(new Event(change));
  }

  return (
    <>
      <button type="button" className="ink-toggle" aria-pressed={on} disabled={mode === "pending" || mode === "system"}
        title={mode === "system" ? "Ink effects are off for your system display preferences" : "Toggle ink effects"}
        onClick={toggleInk}>
        <span className="ink-switch" aria-hidden="true" />
        <span>Ink {on ? "on" : "off"}</span>
      </button>
      <canvas width="1" height="1" ref={canvas} className="ink-canvas" aria-hidden="true" hidden={!on} />
    </>
  );
}
