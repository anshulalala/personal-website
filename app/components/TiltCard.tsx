"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Shiny "trading card" headshot.
 *
 * - Tilts toward the cursor once it comes NEAR the card (not just on top of it);
 *   the effect fades in as the cursor approaches and eases back to flat as it leaves.
 * - A diagonal sheen sweeps across the card as it tilts (same idea as the
 *   framer-motion snippet: sheen position = rotateX + rotateY, mapped to a
 *   gradient stop), plus a soft glare that follows the cursor.
 * - Written without framer-motion: values are smoothed with requestAnimationFrame
 *   and written straight to CSS custom properties, so React never re-renders.
 */

const MAX_TILT = 12; // degrees at the card's edge
const PROXIMITY = 1.2; // how far outside the card (in card half-sizes) it starts reacting
const SMOOTHING = 0.12; // 0–1, higher = snappier

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const mapRange = (v: number, inMin: number, inMax: number, outMin: number, outMax: number) =>
  outMin + ((clamp(v, inMin, inMax) - inMin) / (inMax - inMin)) * (outMax - outMin);

export default function TiltCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { rx: 0, ry: 0, gx: 50, gy: 50, strength: 0 };
    const current = { ...target };
    let frame = 0;

    const render = () => {
      let settled = true;
      for (const key of Object.keys(target) as (keyof typeof target)[]) {
        const delta = target[key] - current[key];
        current[key] += delta * SMOOTHING;
        if (Math.abs(delta) > 0.01) settled = false;
      }

      const { rx, ry, gx, gy, strength } = current;
      // Diagonal sheen: tilt sum → gradient stop position (as in the snippet)
      const sheen = mapRange(rx + ry, -MAX_TILT, MAX_TILT, -100, 200);

      card.style.setProperty("--rx", `${rx}deg`);
      card.style.setProperty("--ry", `${ry}deg`);
      card.style.setProperty("--sheen", `${sheen}%`);
      card.style.setProperty("--gx", `${gx}%`);
      card.style.setProperty("--gy", `${gy}%`);
      card.style.setProperty("--strength", `${strength}`);

      frame = settled ? 0 : requestAnimationFrame(render);
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      // Use the untransformed box so the tilt doesn't feed back into itself
      const rect = card.parentElement!.getBoundingClientRect();
      const halfW = rect.width / 2;
      const halfH = rect.height / 2;
      const nx = (e.clientX - (rect.left + halfW)) / halfW; // -1..1 across the card
      const ny = (e.clientY - (rect.top + halfH)) / halfH;

      // 1 while over the card, fading to 0 at PROXIMITY half-sizes beyond the edge
      const outside = Math.max(Math.abs(nx), Math.abs(ny)) - 1;
      const strength = clamp(1 - outside / PROXIMITY, 0, 1);

      target.ry = clamp(nx, -1, 1) * MAX_TILT * strength;
      target.rx = -clamp(ny, -1, 1) * MAX_TILT * strength;
      target.gx = clamp((nx + 1) * 50, 0, 100);
      target.gy = clamp((ny + 1) * 50, 0, 100);
      target.strength = strength;
      kick();
    };

    const onLeave = () => {
      target.rx = 0;
      target.ry = 0;
      target.strength = 0;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div style={{ perspective: "1000px", width: "clamp(180px, 22vw, 260px)" }}>
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-[14px]"
        style={{
          transform:
            "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) scale(calc(1 + var(--strength, 0) * 0.04))",
          transformStyle: "preserve-3d",
          willChange: "transform",
          boxShadow:
            "calc(var(--ry, 0deg) / 1deg * -1px) calc(var(--rx, 0deg) / 1deg * 1px + 14px) 32px rgba(26, 43, 74, 0.45)",
        }}
      >
        <Image
          // Other version saved at /magician-card-anime.webp (height 1341)
          src="/magician-card-pixel.webp"
          alt="Anshula as The Magician tarot card"
          width={800}
          height={1339}
          priority
          draggable={false}
          className="block h-auto w-full select-none"
        />

        {/* Diagonal sheen that sweeps with the tilt */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(55deg, transparent, rgba(255 255 255 / 1) var(--sheen, 50%), transparent)",
            mixBlendMode: "overlay",
            opacity: "calc(var(--strength, 0) * 0.75)",
          }}
        />

        {/* Soft glare that follows the cursor */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255 255 255 / 0.55), transparent 55%)",
            mixBlendMode: "soft-light",
            opacity: "var(--strength, 0)",
          }}
        />
      </div>
    </div>
  );
}
