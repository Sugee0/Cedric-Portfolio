type Point = { x: number; y: number; time: number };
type Stamp = Point & { color: number };
type Bounds = { left: number; top: number; right: number; bottom: number };

const inks = ["#354ccc", "#ed725d", "#e6ac19"];
const trailLife = 600;
const gridStep = 8;
const trailRadius = 70;
const stampLife = 460;

function paintTrail(ctx: CanvasRenderingContext2D, points: Point[], now: number) {
  const columns = Math.ceil(ctx.canvas.clientWidth / gridStep);
  const rows = Math.ceil(ctx.canvas.clientHeight / gridStep);
  const cells = new Map<number, number>();

  for (const point of points) {
    const fade = 1 - (now - point.time) / trailLife;
    const firstColumn = Math.max(0, Math.floor((point.x - trailRadius) / gridStep));
    const lastColumn = Math.min(columns - 1, Math.floor((point.x + trailRadius) / gridStep));
    const firstRow = Math.max(0, Math.floor((point.y - trailRadius) / gridStep));
    const lastRow = Math.min(rows - 1, Math.floor((point.y + trailRadius) / gridStep));

    for (let row = firstRow; row <= lastRow; row++) {
      for (let column = firstColumn; column <= lastColumn; column++) {
        const dx = (column + .5) * gridStep - point.x;
        const dy = (row + .5) * gridStep - point.y;
        const distance = Math.sqrt(dx * dx + dy * dy) / trailRadius;
        if (distance >= 1) continue;
        const intensity = fade * (1 - distance) ** 2;
        const cell = row * columns + column;
        if (intensity > (cells.get(cell) ?? .015)) cells.set(cell, intensity);
      }
    }
  }

  for (const [cell, intensity] of cells) {
    const column = cell % columns;
    const row = Math.floor(cell / columns);
    const pattern = ((Math.imul(column + 1, 73856093) ^ Math.imul(row + 1, 19349663)) >>> 0) % 3;
    ctx.globalAlpha = intensity * .8;
    ctx.beginPath();
    ctx.arc((column + .5) * gridStep, (row + .5) * gridStep, pattern === 2 ? 1 : 2.1, 0, Math.PI * 2);
    if (pattern === 1) {
      ctx.strokeStyle = inks[1];
      ctx.lineWidth = 1;
      ctx.stroke();
    } else {
      ctx.fillStyle = pattern === 2 ? inks[2] : inks[0];
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

function paintStamp(ctx: CanvasRenderingContext2D, stamp: Stamp, now: number) {
  const progress = Math.min(1, (now - stamp.time) / stampLife);
  const spread = 3 + 19 * (1 - (1 - progress) ** 3);
  ctx.save();
  ctx.translate(stamp.x, stamp.y);
  ctx.rotate(stamp.color * .36 + progress * .2);
  ctx.globalAlpha = 1 - progress ** 1.7;
  ctx.lineCap = "round";
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = inks[(i + stamp.color) % inks.length];
    ctx.lineWidth = i % 2 ? 2 : 3.5;
    ctx.beginPath();
    ctx.moveTo(0, spread);
    ctx.lineTo(0, spread + (i % 2 ? 3 : 7) * (1 - progress));
    ctx.stroke();
  }
  ctx.restore();
}

const surfaceProperties = ["--print-x", "--print-y", "--eye-x", "--eye-y", "--studio-rx", "--studio-ry"];

// One viewport overlay serves the whole page. Keep native pointer and touch behavior.
export function startInk(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const points: Point[] = [];
  const stamps: Stamp[] = [];
  let lastPaint: Bounds | null = null;
  let surface: HTMLElement | null = null;
  let sample: Point | null = null;
  let hover: Point | null = null;
  let frame = 0;
  let resizeNeeded = true;
  let nextColor = 0;

  function releaseSurface() {
    if (!surface) return;
    delete surface.dataset.studioActive;
    for (const prop of surfaceProperties) surface.style.removeProperty(prop);
    surface = null;
  }

  function updateSurface() {
    if (!surface || !sample) return;
    const rect = surface.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const u = Math.max(-1, Math.min(1, (sample.x - rect.left) * 2 / rect.width - 1));
    const v = Math.max(-1, Math.min(1, (sample.y - rect.top) * 2 / rect.height - 1));
    if (surface.dataset.studioSurface === "print") {
      surface.style.setProperty("--print-x", (u * 5).toFixed(2) + "px");
      surface.style.setProperty("--print-y", (v * 4).toFixed(2) + "px");
      surface.style.setProperty("--eye-x", (u * 3).toFixed(2) + "px");
      surface.style.setProperty("--eye-y", (v * 2.5).toFixed(2) + "px");
    } else {
      surface.style.setProperty("--studio-rx", (-v * 3).toFixed(2) + "deg");
      surface.style.setProperty("--studio-ry", (u * 4).toFixed(2) + "deg");
    }
    surface.dataset.studioActive = "true";
    sample = null;
  }

  function erase() {
    if (!lastPaint || !ctx) return;
    ctx.clearRect(lastPaint.left, lastPaint.top, lastPaint.right - lastPaint.left, lastPaint.bottom - lastPaint.top);
    lastPaint = null;
  }

  function include(point: Point, padding: number) {
    if (!lastPaint) lastPaint = { left: point.x, top: point.y, right: point.x, bottom: point.y };
    lastPaint.left = Math.min(lastPaint.left, point.x - padding);
    lastPaint.top = Math.min(lastPaint.top, point.y - padding);
    lastPaint.right = Math.max(lastPaint.right, point.x + padding);
    lastPaint.bottom = Math.max(lastPaint.bottom, point.y + padding);
  }

  function paint() {
    frame = 0;
    if (!ctx) return;
    const now = performance.now();
    if (resizeNeeded) {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.ceil(canvas.clientWidth * ratio);
      canvas.height = Math.ceil(canvas.clientHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      resizeNeeded = false;
    }
    erase();
    updateSurface();
    while (points.length && now - points[0].time >= trailLife) points.shift();
    while (stamps.length && now - stamps[0].time >= stampLife) stamps.shift();

    if (points.length) {
      paintTrail(ctx, points, now);
      for (const point of points) include(point, trailRadius + gridStep);
    }
    if (hover) {
      const radius = 74;
      const glow = ctx.createRadialGradient(hover.x, hover.y, 4, hover.x, hover.y, radius);
      glow.addColorStop(0, "#ff986a80");
      glow.addColorStop(.45, "#ffb96a52");
      glow.addColorStop(1, "#ffb96a00");
      ctx.fillStyle = glow;
      ctx.fillRect(hover.x - radius, hover.y - radius, radius * 2, radius * 2);
      include(hover, radius);
    }
    for (const stamp of stamps) {
      paintStamp(ctx, stamp, now);
      include(stamp, 32);
    }
    if (points.length || stamps.length) frame = requestAnimationFrame(paint);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function move(event: PointerEvent) {
    if (!event.isPrimary || event.pointerType === "touch" || document.hidden) return;
    const next = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-studio-surface]") : null;
    if (next !== surface) { releaseSurface(); surface = next; }
    const now = performance.now();
    const point = { x: event.clientX, y: event.clientY, time: now };
    sample = point;
    hover = point;
    const previous = points.at(-1);
    if (!points.length || previous?.x !== point.x || previous?.y !== point.y) {
      points.push(point);
      if (points.length > 20) points.shift();
    }
    schedule();
  }

  function stamp(event: MouseEvent) {
    if (!event.detail || event.button !== 0 || document.hidden) return;
    if (event.target instanceof Element && event.target.closest(".ink-toggle")) return;
    if (stamps.length >= 8) stamps.shift();
    stamps.push({ x: event.clientX, y: event.clientY, time: performance.now(), color: nextColor });
    nextColor = (nextColor + 1) % inks.length;
    schedule();
  }

  function reset() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    sample = null;
    hover = null;
    points.length = 0;
    stamps.length = 0;
    erase();
    releaseSurface();
  }

  function resize() { reset(); resizeNeeded = true; }
  function leave(event: PointerEvent) { if (!event.relatedTarget) reset(); }
  function visibility() { if (document.hidden) reset(); }

  const events = new AbortController();
  const passive = { passive: true, signal: events.signal };
  document.addEventListener("pointerover", move, passive);
  document.addEventListener("pointermove", move, passive);
  document.addEventListener("click", stamp, passive);
  document.addEventListener("pointerout", leave, passive);
  document.addEventListener("pointercancel", reset, passive);
  document.addEventListener("visibilitychange", visibility, passive);
  document.addEventListener("focusin", reset, passive);
  window.addEventListener("blur", reset, passive);
  window.addEventListener("scroll", reset, passive);
  window.addEventListener("resize", resize, passive);
  return () => { events.abort(); reset(); };
}
