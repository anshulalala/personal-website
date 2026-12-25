"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

/** Alt text per page, in reading order. Files are /holiday-zine-2026/{n}.webp */
const PAGES = [
  "Cover: Anshula Singh, Take a Walk with Me, Holiday Zine 2026, with a hand-drawn running shoe",
  "Handwritten letter, part 1: Hello and Happy Holidays! 2026, what a year.",
  "Handwritten letter, part 2: side quests, and finding my way back to Anshula",
  "Handwritten letter, part 3: looking back fondly on the year, and thank you for being a part of my orbit",
  "Handwritten letter, part 4: I wish you an incredible year ahead. Hugs, Anshula",
  "2026 favorites: a handwritten list of albums, movies and books",
  "Love is all around: a collage of photos with friends and family",
  "2026 quests I completed: a handwritten numbered list",
  "Camino Francés: a hand-drawn map of the route from Saint-Jean-Pied-de-Port to Finisterre, with notes from 40 days of walking",
  "The year month by month, January to December, with a grid of twelve photos",
];

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 4;
const STEP = 1.25;

/** Safari-only trackpad pinch event. */
type GestureEvent = UIEvent & { scale: number; clientX: number; clientY: number };

export default function ZineViewer() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef(1);
  const [zoom, setZoom] = useState(1);
  const [page, setPage] = useState(1);

  /** Zoom while keeping the spot under (x, y) in place. Defaults to the center. */
  const zoomTo = useCallback((target: number, x?: number, y?: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, target));
    const cx = x ?? scroller.clientWidth / 2;
    const cy = y ?? scroller.clientHeight / 2;

    const pages = [...scroller.querySelectorAll<HTMLElement>("[data-page]")];
    const anchor = pages.find((el) => el.getBoundingClientRect().bottom >= cy) ?? pages[pages.length - 1];
    const before = anchor.getBoundingClientRect();
    const fx = (cx - before.left) / before.width;
    const fy = (cy - before.top) / before.height;

    scroller.style.setProperty("--zoom", String(next));

    const after = anchor.getBoundingClientRect();
    scroller.scrollLeft += after.left + fx * after.width - cx;
    scroller.scrollTop += after.top + fy * after.height - cy;
    zoomRef.current = next;
    setZoom(next);
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    // The scroller, not the document, scrolls: focus it so arrows/space work.
    scroller.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "+" || e.key === "=") zoomTo(zoomRef.current * STEP);
      else if (e.key === "-") zoomTo(zoomRef.current / STEP);
      else if (e.key === "0") zoomTo(1);
    };

    // Trackpad pinch arrives as ctrl+wheel in Chrome, Edge and Firefox.
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      const delta = Math.max(-50, Math.min(50, e.deltaY));
      zoomTo(zoomRef.current * Math.exp(-delta * 0.01), e.clientX, e.clientY);
    };

    // Touch pinch.
    let pinch: { distance: number; zoom: number } | null = null;
    const distance = (t: TouchList) =>
      Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const onTouchStart = (e: TouchEvent) => {
      pinch = e.touches.length === 2 ? { distance: distance(e.touches), zoom: zoomRef.current } : null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!pinch || e.touches.length !== 2) return;
      e.preventDefault();
      const [a, b] = [e.touches[0], e.touches[1]];
      zoomTo(
        (pinch.zoom * distance(e.touches)) / pinch.distance,
        (a.clientX + b.clientX) / 2,
        (a.clientY + b.clientY) / 2,
      );
    };
    const onTouchEnd = () => {
      pinch = null;
    };

    // Trackpad pinch in desktop Safari. iOS fires these too; touch handles it.
    let gestureZoom = 1;
    const onGestureStart = (e: Event) => {
      e.preventDefault();
      gestureZoom = zoomRef.current;
    };
    const onGestureChange = (e: Event) => {
      e.preventDefault();
      if (pinch) return;
      const g = e as GestureEvent;
      zoomTo(gestureZoom * g.scale, g.clientX, g.clientY);
    };

    // Drag to pan with a mouse.
    let drag: { x: number; y: number } | null = null;
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      // Leave the scrollbars alone.
      if (e.clientX >= scroller.clientWidth || e.clientY >= scroller.clientHeight) return;
      drag = { x: e.clientX, y: e.clientY };
      scroller.setPointerCapture(e.pointerId);
      scroller.style.cursor = "grabbing";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!drag) return;
      scroller.scrollLeft -= e.clientX - drag.x;
      scroller.scrollTop -= e.clientY - drag.y;
      drag = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = () => {
      drag = null;
      scroller.style.cursor = "";
    };

    const onDoubleClick = (e: MouseEvent) =>
      zoomTo(zoomRef.current > 1.01 ? 1 : 2, e.clientX, e.clientY);

    const onScroll = () => {
      const middle = scroller.clientHeight / 2;
      const pages = [...scroller.querySelectorAll("[data-page]")];
      const index = pages.findIndex((el) => el.getBoundingClientRect().bottom >= middle);
      setPage(index === -1 ? pages.length : index + 1);
    };

    const controller = new AbortController();
    const { signal } = controller;
    const active = { signal, passive: false };
    window.addEventListener("keydown", onKey, { signal });
    scroller.addEventListener("wheel", onWheel, active);
    scroller.addEventListener("touchstart", onTouchStart, { signal, passive: true });
    scroller.addEventListener("touchmove", onTouchMove, active);
    scroller.addEventListener("touchend", onTouchEnd, { signal });
    scroller.addEventListener("touchcancel", onTouchEnd, { signal });
    scroller.addEventListener("gesturestart", onGestureStart, active);
    scroller.addEventListener("gesturechange", onGestureChange, active);
    scroller.addEventListener("pointerdown", onPointerDown, { signal });
    scroller.addEventListener("pointermove", onPointerMove, { signal });
    scroller.addEventListener("pointerup", onPointerUp, { signal });
    scroller.addEventListener("pointercancel", onPointerUp, { signal });
    scroller.addEventListener("dblclick", onDoubleClick, { signal });
    scroller.addEventListener("scroll", onScroll, { signal, passive: true });
    return () => controller.abort();
  }, [zoomTo]);

  const button =
    "flex h-11 min-w-11 cursor-pointer items-center justify-center px-2 hover:bg-[#dceefb] disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--color-celestial-dusk)]";
  const panel = "border-2 border-[var(--color-ink)] bg-[#fffdf0]";

  return (
    <div className="absolute inset-0 text-xl text-[var(--color-ink)]">
      <div
        ref={scrollerRef}
        tabIndex={0}
        role="region"
        aria-label="Zine pages"
        className="absolute inset-0 cursor-grab touch-pan-x touch-pan-y select-none overflow-auto overscroll-contain outline-none [overflow-anchor:none]"
      >
        <div className="flex w-max min-w-full flex-col items-center gap-8 px-4 pt-20 pb-28 sm:gap-12">
          {PAGES.map((alt, i) => (
            <Image
              key={alt}
              data-page={i + 1}
              src={`/holiday-zine-2026/${i + 1}.webp`}
              alt={alt}
              width={1398}
              height={2000}
              // Async decoding (the default) can leave a loaded page blank for seconds.
              decoding="sync"
              loading={i < 2 ? "eager" : "lazy"}
              draggable={false}
              className="h-auto max-w-none bg-white shadow-[0_2px_14px_rgba(26,43,74,0.16)]"
              style={{ width: "calc(min(100vw - 2rem, 760px) * var(--zoom, 1))" }}
            />
          ))}
        </div>
      </div>

      <Link href="/" className={`absolute top-4 left-4 ${panel} ${button} px-3`}>
        ← home
      </Link>

      <div
        role="toolbar"
        aria-label="Zine controls"
        className={`absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 items-center whitespace-nowrap ${panel}`}
      >
        <span className="px-4 tabular-nums" aria-label={`Page ${page} of ${PAGES.length}`}>
          {page} / {PAGES.length}
        </span>
        <span aria-hidden="true" className="h-6 w-0.5 bg-[var(--color-ink)] opacity-20" />
        <button
          type="button"
          className={`${button} text-3xl`}
          aria-label="Zoom out"
          disabled={zoom <= MIN_ZOOM}
          onClick={() => zoomTo(zoomRef.current / STEP)}
        >
          −
        </button>
        <button
          type="button"
          className={`${button} w-16 tabular-nums`}
          aria-label={`Zoom ${Math.round(zoom * 100)}%. Reset to 100%`}
          title="Reset zoom"
          onClick={() => zoomTo(1)}
        >
          {Math.round(zoom * 100)}%
        </button>
        <button
          type="button"
          className={`${button} text-3xl`}
          aria-label="Zoom in"
          disabled={zoom >= MAX_ZOOM}
          onClick={() => zoomTo(zoomRef.current * STEP)}
        >
          +
        </button>
      </div>
    </div>
  );
}
