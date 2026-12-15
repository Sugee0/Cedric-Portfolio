"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { profile } from "../content/portfolio";

const fineMotion =
  "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)";

export function ThemeSwitch() {
  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* Storage can be blocked. */
    }
  }
  return (
    <button
      className="theme"
      aria-label="Toggle light and dark theme"
      onClick={toggle}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <g className="sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </g>
        <path className="moon" d="M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z" />
      </svg>
    </button>
  );
}

export function Pointer() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const dot = ref.current!;
    const media = matchMedia(fineMotion);
    let frame = 0,
      x = 0,
      y = 0;
    let magnet: HTMLElement | null = null;
    function clear() {
      if (magnet) magnet.style.removeProperty("translate");
      magnet = null;
    }
    function hide() {
      clear();
      dot.hidden = true;
      cancelAnimationFrame(frame);
      frame = 0;
    }
    function paint() {
      frame = 0;
      dot.style.translate = x + "px " + y + "px";
      dot.hidden = false;
      if (magnet) {
        const b = magnet.getBoundingClientRect();
        magnet.style.translate =
          (x - b.left - b.width / 2) * 0.045 +
          "px " +
          (y - b.top - b.height / 2) * 0.09 +
          "px";
      }
    }
    function move(e: PointerEvent) {
      if (!media.matches || e.pointerType === "touch") return hide();
      x = e.clientX;
      y = e.clientY;
      const hit = (e.target as Element).closest<HTMLElement>(
        "a,button,summary",
      );
      if (hit !== magnet) clear();
      if (hit?.matches(".action")) magnet = hit;
      dot.dataset.mode = hit?.matches(".project-preview")
        ? "zoom"
        : hit
          ? "link"
          : "idle";
      if (!frame) frame = requestAnimationFrame(paint);
    }
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", hide);
    window.addEventListener("scroll", hide);
    window.addEventListener("blur", hide);
    media.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("blur", hide);
      media.removeEventListener("change", hide);
    };
  }, []);
  return <span hidden aria-hidden="true" className="pointer" ref={ref} />;
}

// Compare each pixel with its local average to trace edges and hatch shadows.
function drawSketch(photo: HTMLImageElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width;
  ctx.drawImage(photo, 0, 0, w, w);
  const pixels = ctx.getImageData(0, 0, w, w);
  ctx.filter = "blur(5px)";
  ctx.drawImage(photo, 0, 0, w, w);
  ctx.filter = "none";
  const blur = ctx.getImageData(0, 0, w, w).data;
  const d = pixels.data;
  for (let i = 0; i < d.length; i += 4) {
    const x = (i / 4) % w,
      y = Math.floor(i / 4 / w);
    const light = (d[i] + 2 * d[i + 1] + d[i + 2]) / 4;
    const avg = (blur[i] + 2 * blur[i + 1] + blur[i + 2]) / 4;
    const shade =
      (255 - light) *
      (0.28 + 0.25 * Math.sin((x + y) * 1.05) + 0.12 * Math.cos((x - y) * 0.8));
    const ink = Math.min(215, Math.max(0, (avg - light) * 6 + shade));
    d[i] = 235 - ink;
    d[i + 1] = 242 - ink;
    d[i + 2] = 255 - ink * 0.86;
  }
  ctx.putImageData(pixels, 0, 0);
}

export function Portrait() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [pinned, pin] = useState(false);
  return (
    <button
      className="portrait-stage"
      aria-label="Pencil sketch"
      aria-pressed={pinned}
      onClick={() => pin(!pinned)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !matchMedia(fineMotion).matches)
          return;
        const b = e.currentTarget.getBoundingClientRect();
        ref.current?.style.setProperty(
          "--spot",
          e.clientX - b.left + "px " + (e.clientY - b.top) + "px",
        );
      }}
      onPointerLeave={() => ref.current?.style.removeProperty("--spot")}
    >
      <Image
        src="/cedric.webp"
        width={600}
        height={600}
        unoptimized
        loading="eager"
        alt={"Portrait of " + profile.name}
        onLoad={(e) => {
          if (ref.current) drawSketch(e.currentTarget, ref.current);
        }}
      />
      <canvas ref={ref} width="600" height="600" aria-hidden="true" />
      <span aria-hidden="true">
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4" />
        </svg>
        {pinned ? "Photo" : "Sketch"}
      </span>
    </button>
  );
}

const symbols: Record<string, string> = {
  HTML: "M3 2h18l-2 18-7 2-7-2z M16 7H8l.5 5h7l-.4 4-3.1 1-3-1",
  CSS: "M3 2h18l-2 18-7 2-7-2z M8 7h8l-1 9-3 1-3-1M9 11h6",
  JavaScript: "M2 2h20v20H2z M10 10v6q0 4-4 1M18 11c-4-3-6 2-2 3s2 6-2 3",
  Python:
    "M12 2H8Q6 2 6 5v2h6M6 7H4Q2 7 2 11v3q0 3 3 3h1v-2q0-3 3-3h6q3 0 3-3V5q0-3-4-3h-2M18 7h2q2 0 2 3v3q0 4-4 4h-6m6 0v2q0 3-4 3h-4q-4 0-4-3v-2M9 5h.2M15 19h.2",
  SQL: "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
  MySQL: "M2 6q7-6 14 1l6 9-6-3 3 7-8-8-4 1zM10 7h.2",
  Excel: "M2 6h12v14H2zM6 10l4 6m0-6-4 6M7 6V3h15v17h-8m0-12h8m-8 5h8",
  "Power BI": "M3 12h4v9H3zM10 7h4v14h-4zM17 2h4v19h-4z",
};
export function ToolStrip({ tools }: { tools: string[] }) {
  const [paused, pause] = useState(false);
  return (
    <div className="strip">
      <div className="window">
        <div className="track" data-paused={paused}>
          {[0, 1].map((i) => (
            <ul
              key={i}
              aria-label={i ? undefined : "Technology stack"}
              aria-hidden={i === 1}
            >
              {tools.map((tool) => (
                <li key={tool}>
                  <svg
                    aria-hidden="true"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={symbols[tool]} />
                  </svg>
                  {tool}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        onClick={() => pause(!paused)}
        aria-label={paused ? "Play skills animation" : "Pause skills animation"}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={paused ? "M4 2v14l11-7Z" : "M4 3h3v12H4zm7 0h3v12h-3z"} />
        </svg>
      </button>
    </div>
  );
}
