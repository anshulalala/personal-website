"use client";

import { useEffect, useRef } from "react";

/** Size of one "8-bit" pixel, in CSS px. Everything snaps to this grid. */
const PX = 4;
/** Widest the zine gets at 100% zoom; big flakes prefer the space beside it. */
const PAGE_WIDTH = 760;
/** Seconds between big snowflakes (random within this range). */
const FLAKE_GAP: [number, number] = [6, 13];

const SNOW_COLORS = ["#c3e2f6", "#a5d5f3", "#8cc4ec", "#b9c6f5"];
const FLAKE_COLORS = ["#6fa8e8", "#6fa8e8", "#5fc3ee", "#35d6ee", "#6b7cf0"];

/** Top-left quarter of each snowflake, mirrored both ways into 11x11. */
const FLAKE_QUARTERS = [
  ["#....#", ".#...#", "..#...", "...#.#", "....##", "##.###"],
  [".....#", ".....#", "....#.", "...#..", "..#...", "##...."],
  [".....#", ".....#", ".....#", "....##", "...###", "######"],
  [".....#", ".#....", "..#..#", "...#.#", "....#.", "#.##.#"],
  [".....#", "...#.#", "....##", ".#.#.#", "..#.##", "######"],
];

type Cell = { x: number; y: number; color: string };
type Snow = { x: number; y: number; speed: number; phase: number; size: number; color: string };
type Flake = { x: number; y: number; speed: number; phase: number; cells: Cell[] };

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];
const snap = (n: number) => Math.round(n / PX) * PX;

function makeFlake(width: number): Flake {
  const quarter = pick(FLAKE_QUARTERS);
  const cells: Cell[] = [];
  for (let y = 0; y < 11; y++) {
    for (let x = 0; x < 11; x++) {
      if (quarter[Math.min(y, 10 - y)][Math.min(x, 10 - x)] === "#") {
        cells.push({ x: x * PX, y: y * PX, color: pick(FLAKE_COLORS) });
      }
    }
  }

  const size = 11 * PX;
  const gutter = (width - PAGE_WIDTH) / 2;
  let x = rand(0, width - size);
  if (gutter > size * 2) {
    x = rand(12, gutter - size - 12);
    if (Math.random() < 0.5) x = width - size - x;
  }
  return { x, y: -size, speed: rand(32, 52), phase: rand(0, 6.28), cells };
}

export default function PixelSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let snow: Snow[] = [];
    let flakes: Flake[] = [];
    let nextFlake = 1;
    let last = 0;
    let frame = 0;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const s of snow) {
        ctx.fillStyle = s.color;
        ctx.fillRect(snap(s.x + Math.sin(time * 0.6 + s.phase) * 10), snap(s.y), s.size, s.size);
      }
      for (const f of flakes) {
        const x = snap(f.x + Math.sin(time * 0.5 + f.phase) * 10);
        const y = snap(f.y);
        for (const c of f.cells) {
          ctx.fillStyle = c.color;
          ctx.fillRect(x + c.x, y + c.y, PX, PX);
        }
      }
    };

    const tick = (now: number) => {
      // Clamp so returning from a background tab doesn't make snow jump.
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      for (const s of snow) {
        s.y += s.speed * dt;
        if (s.y > height) {
          s.y = -PX * 2;
          s.x = rand(0, width);
        }
      }
      for (const f of flakes) f.y += f.speed * dt;
      flakes = flakes.filter((f) => f.y < height);
      nextFlake -= dt;
      if (nextFlake <= 0) {
        flakes.push(makeFlake(width));
        nextFlake = rand(...FLAKE_GAP);
      }
      draw(now / 1000);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (motion.matches) {
        // Reduced motion: one still scene instead of falling snow.
        flakes = [0.2, 0.55, 0.8].map((at) => ({ ...makeFlake(width), y: height * at }));
        draw(0);
      } else {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      snow = Array.from({ length: Math.min(130, Math.round((width * height) / 11000)) }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        speed: rand(18, 48),
        phase: rand(0, 6.28),
        size: Math.random() < 0.25 ? PX * 2 : PX,
        color: pick(SNOW_COLORS),
      }));
      start();
    };

    resize();
    window.addEventListener("resize", resize);
    motion.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", start);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
