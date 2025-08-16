// app/components/ParallaxDots.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function ParallaxDots() {
  const elRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      const ny = (e.clientY - innerHeight / 2) / (innerHeight / 2);
      elRef.current?.style.setProperty("--pd-cx", String(nx));
      elRef.current?.style.setProperty("--pd-cy", String(ny));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const dots = (
    <div
      ref={elRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
      style={
        {
          // --- Config ---
          "--pd-size": "28px", // spacing between dots
          "--pd-color": "rgba(0,0,0,0.15)", // dot color
          "--pd-bg": "#ffffff", // background
          "--pd-shift": "20px", // how much dots move
          "--pd-rot": "6deg", // max tilt
          "--pd-scale": "1.3", // slight zoom to hide edges

          // --- Dot pattern ---
          backgroundImage:
            "radial-gradient(var(--pd-color) 1px, transparent 1px)",
          backgroundSize: "var(--pd-size) var(--pd-size)",
          backgroundColor: "var(--pd-bg)",

          // --- Parallax movement ---
          backgroundPosition: `calc(50% + calc(var(--pd-cx,0) * var(--pd-shift)))
           calc(50% + calc(var(--pd-cy,0) * var(--pd-shift)))`,

          transform: `perspective(1000px)
           rotateX(calc(var(--pd-cy,0) * var(--pd-rot)))
           rotateY(calc(var(--pd-cx,0) * -1 * var(--pd-rot)))
           translate3d(
             calc(var(--pd-cx,0) * 8px),
             calc(var(--pd-cy,0) * 8px),
             0
           )
           scale(var(--pd-scale))`,

          willChange: "transform, background-position",
        } as React.CSSProperties
      }
    />
  );

  return mounted ? createPortal(dots, document.body) : null;
}
