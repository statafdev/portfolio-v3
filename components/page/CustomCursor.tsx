// app/components/CustomCursor.tsx
"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";

/**
 * A smooth custom cursor (dot + ring) for desktop pointers.
 * - Disables automatically on touch/coarse pointers & reduced-motion.
 * - Hides native cursor globally while mounted (configurable).
 * - Uses rAF + lerp for buttery motion; minimal style writes.
 */
export default function CustomCursor({
  hideNativeCursor = true,
  dotSize = 6, // px
  ringSize = 22, // px
  ringActiveSize = 30, // px when hovering interactive targets
  color = "rgba(0,0,0,1)",
  ringColor = "rgba(0,0,0,0.6)",
}: {
  hideNativeCursor?: boolean;
  dotSize?: number;
  ringSize?: number;
  ringActiveSize?: number;
  color?: string;
  ringColor?: string;
}) {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const target = useRef({ x: 0, y: 0, visible: false, overInteractive: false });
  const pos = useRef({ x: 0, y: 0 });

  const [mounted, setMounted] = useState(false);
  const [enabled, setEnabled] = useState(false);

  // Only enable on desktop, fine pointers, and when not reduced-motion
  useEffect(() => {
    const isCoarse =
      typeof window !== "undefined" &&
      (window.matchMedia?.("(pointer: coarse)")?.matches ||
        "ontouchstart" in window);

    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    setEnabled(!isCoarse && !reduced);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current!;
    const ring = ringRef.current!;

    const prevBodyCursor = document.body.style.cursor;
    if (hideNativeCursor) {
      document.documentElement.style.cursor = "none";
      document.body.style.cursor = "none";
    }

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      target.current.visible = true;
    };

    const onLeaveWindow = () => {
      target.current.visible = false;
    };

    // Event delegation: detect interactive targets to grow the ring
    const onOver = (e: MouseEvent) => {
      const el = e.target as Element | null;
      const interactive = el?.closest?.(
        "a,button,[role='button'],input,textarea,select,label,summary"
      );
      target.current.overInteractive = Boolean(interactive);
    };

    // Optional: click ripple (quick scale pulse)
    const onDown = () => {
      ring.animate(
        [
          { transform: ring.style.transform, opacity: ring.style.opacity },
          { transform: `${ring.style.transform} scale(0.9)`, opacity: 1 },
        ],
        { duration: 120, easing: "ease-out" }
      );
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mouseout", onLeaveWindow, { passive: true });
    window.addEventListener("blur", onLeaveWindow, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });

    // rAF loop with lerp smoothing
    const tick = () => {
      const k = 0.2; // lerp factor (higher = snappier)
      pos.current.x += (target.current.x - pos.current.x) * k;
      pos.current.y += (target.current.y - pos.current.y) * k;

      const x = pos.current.x;
      const y = pos.current.y;

      // dot (tight follow)
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      dot.style.opacity = target.current.visible ? "1" : "0";

      // ring (slight lag, but we can use same pos for simplicity)
      ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.style.opacity = target.current.visible ? "1" : "0";

      // ring size based on interactive hover state (no layout reads)
      if (target.current.overInteractive) {
        ring.dataset.active = "true";
      } else {
        ring.dataset.active = "false";
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onLeaveWindow);
      window.removeEventListener("blur", onLeaveWindow);
      window.removeEventListener("mousedown", onDown);
      document.body.style.cursor = prevBodyCursor;
      if (hideNativeCursor) {
        document.documentElement.style.cursor = "";
        document.body.style.cursor = "";
        // Reset any existing cursor styles
        const elements = document.querySelectorAll("*");
        elements.forEach((element) => {
          (element as HTMLElement).style.cursor = "";
        });
      }
    };
  }, [enabled, hideNativeCursor]);

  if (!mounted || !enabled) return null;

  // Render into <body> to escape local stacking contexts/z-index traps
  return createPortal(
    <>
      {/* Solid dot */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: dotSize,
          height: dotSize,
          background: color,
          opacity: 0,
          willChange: "transform, opacity",
        }}
      />

      {/* Outer ring */}
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: ringSize,
          height: ringSize,
          border: `1px solid ${ringColor}`,
          opacity: 0,
          transition: "width 120ms ease, height 120ms ease, opacity 120ms ease",
          willChange: "transform, opacity, width, height",
        }}
        data-active="false"
      />

      {/* Global styles for cursor + ring active sizing */}
      <style jsx global>{`
        /* Hide native cursor everywhere while mounted */
        ${hideNativeCursor ? `html, body, * { cursor: none !important; }` : ""}

        /* Keep text caret if you prefer:
           Replace the line above with:
           html, body, *:not(input):not(textarea):not(select) { cursor: none !important; }
        */

        /* Ring grows on interactive elements without layout reads */
        [data-active="true"] {
          width: ${ringActiveSize}px !important;
          height: ${ringActiveSize}px !important;
          border-color: rgba(0, 0, 0, 0.9) !important;
        }

        /* Avoid text selection glitches while dragging */
        ::selection {
          background: rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </>,
    document.body
  );
}
