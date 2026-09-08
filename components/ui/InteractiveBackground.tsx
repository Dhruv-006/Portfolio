"use client";

import { useRef, useEffect, useCallback, useSyncExternalStore } from "react";
import gsap from "gsap";

// ──────────────────────────────────────────────
// Pointer capability hook (reuses same pattern as CustomCursor)
// ──────────────────────────────────────────────
function useFinePointer(): boolean {
  const subscribe = useCallback((cb: () => void) => {
    const mq = window.matchMedia("(pointer: fine)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  }, []);
  const getSnapshot = useCallback(() => window.matchMedia("(pointer: fine)").matches, []);
  const getServerSnapshot = useCallback(() => false, []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function useReducedMotionSync(): boolean {
  const subscribe = useCallback((cb: () => void) => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  }, []);
  const getSnapshot = useCallback(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const getServerSnapshot = useCallback(() => false, []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

// ──────────────────────────────────────────────
// SVG artwork — one function per section motif
// ──────────────────────────────────────────────
// All coordinates are in a 1920×5000 viewBox.
// Colors use currentColor (set via CSS on the container).
// Individual element opacities are kept low (0.3–0.55) so that even
// inside the full-strength core of the reveal mask they remain subtle.

function HeroArtwork() {
  return (
    <g opacity="0.4">
      {/* 4×3 grid */}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={`hv-${i}`} x1={320 + i * 320} y1={80} x2={320 + i * 320} y2={720} stroke="currentColor" strokeWidth="0.5" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <line key={`hh-${i}`} x1={320} y1={80 + i * 213} x2={1600} y2={80 + i * 213} stroke="currentColor" strokeWidth="0.5" />
      ))}
      {/* Concentric arcs */}
      <circle cx="960" cy="400" r="260" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
      <circle cx="960" cy="400" r="160" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      {/* DT watermark */}
      <text x="920" y="420" fontSize="120" fontFamily="var(--font-display)" fill="currentColor" opacity="0.08" letterSpacing="-0.04em">DT</text>
      {/* Coordinate ticks */}
      {[400, 600, 800, 1000, 1200, 1400].map((x) => (
        <g key={`ht-${x}`} opacity="0.3">
          <line x1={x} y1={715} x2={x} y2={725} stroke="currentColor" strokeWidth="0.5" />
          <text x={x} y={740} fontSize="7" fontFamily="var(--font-sans)" fill="currentColor" textAnchor="middle">{x}</text>
        </g>
      ))}
      {/* Small crosshair */}
      <line x1="1500" y1="180" x2="1500" y2="200" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />
      <line x1="1490" y1="190" x2="1510" y2="190" stroke="currentColor" strokeWidth="0.5" opacity="0.35" />
    </g>
  );
}

function ProjectsArtwork() {
  const baseY = 900;
  return (
    <g opacity="0.35">
      {/* Interface wireframe fragments */}
      <rect x="200" y={baseY + 60} width="180" height="110" rx="2" fill="none" stroke="currentColor" strokeWidth="0.5" />
      <rect x="210" y={baseY + 72} width="80" height="8" rx="1" fill="currentColor" opacity="0.15" />
      <rect x="210" y={baseY + 88} width="160" height="5" rx="1" fill="currentColor" opacity="0.08" />
      <rect x="210" y={baseY + 98} width="120" height="5" rx="1" fill="currentColor" opacity="0.08" />
      {/* Small grid */}
      {[0, 1, 2, 3].map((i) => (
        <line key={`pg-${i}`} x1={1400} y1={baseY + 40 + i * 50} x2={1750} y2={baseY + 40 + i * 50} stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={`pv-${i}`} x1={1400 + i * 87.5} y1={baseY + 40} x2={1400 + i * 87.5} y2={baseY + 190} stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      ))}
      {/* Tiny label */}
      <text x="1400" y={baseY + 30} fontSize="7" fontFamily="var(--font-sans)" fill="currentColor" opacity="0.4" letterSpacing="0.1em">SELECTED WORK</text>
      {/* Small circles (product dots) */}
      <circle cx="700" cy={baseY + 100} r="3" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      <circle cx="750" cy={baseY + 130} r="5" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      <circle cx="720" cy={baseY + 160} r="2" fill="currentColor" opacity="0.2" />
    </g>
  );
}

function AboutArtwork() {
  const baseY = 1900;
  return (
    <g opacity="0.35">
      {/* Timeline verticals */}
      <line x1="300" y1={baseY} x2="300" y2={baseY + 600} stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      {/* Coordinate marks */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={`at-${i}`} opacity="0.35">
          <circle cx="300" cy={baseY + 60 + i * 120} r="2" fill="currentColor" />
          <text x="315" y={baseY + 63 + i * 120} fontSize="7" fontFamily="var(--font-sans)" fill="currentColor">
            {`y: ${baseY + 60 + i * 120}`}
          </text>
        </g>
      ))}
      {/* Small architectural rectangle */}
      <rect x="1400" y={baseY + 80} width="200" height="140" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.25" />
      <line x1="1400" y1={baseY + 150} x2="1600" y2={baseY + 150} stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
      {/* Tiny label */}
      <text x="1410" y={baseY + 100} fontSize="7" fontFamily="var(--font-sans)" fill="currentColor" opacity="0.4" letterSpacing="0.08em">ABOUT</text>
      {/* Small circles */}
      <circle cx="800" cy={baseY + 300} r="80" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.15" />
    </g>
  );
}

function ExperienceArtwork() {
  const baseY = 2800;
  return (
    <g opacity="0.35">
      {/* Vertical rule */}
      <line x1="1650" y1={baseY} x2="1650" y2={baseY + 500} stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
      {/* Numbered markers */}
      {[0, 1, 2].map((i) => (
        <g key={`em-${i}`} opacity="0.4">
          <line x1="1640" y1={baseY + 60 + i * 160} x2="1660" y2={baseY + 60 + i * 160} stroke="currentColor" strokeWidth="0.5" />
          <text x="1670" y={baseY + 63 + i * 160} fontSize="8" fontFamily="var(--font-sans)" fill="currentColor">
            {`0${i + 1}`}
          </text>
        </g>
      ))}
      {/* Tick marks */}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`et-${i}`} x1="1645" y1={baseY + 30 + i * 60} x2="1655" y2={baseY + 30 + i * 60} stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
      ))}
      {/* Small wireframe */}
      <rect x="250" y={baseY + 100} width="120" height="80" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
      <text x="260" y={baseY + 120} fontSize="7" fontFamily="var(--font-sans)" fill="currentColor" opacity="0.35" letterSpacing="0.08em">EXP</text>
    </g>
  );
}

function ContactArtwork() {
  const baseY = 3600;
  return (
    <g opacity="0.3">
      {/* Node dots */}
      {[
        [400, 80], [600, 140], [500, 250], [750, 200], [350, 300],
        [1300, 100], [1500, 180], [1400, 280], [1200, 220],
      ].map(([x, y], i) => (
        <circle key={`cn-${i}`} cx={x} cy={baseY + y} r="2" fill="currentColor" opacity="0.4" />
      ))}
      {/* Connection lines */}
      {[
        [400, 80, 600, 140], [600, 140, 500, 250], [500, 250, 750, 200],
        [1300, 100, 1500, 180], [1500, 180, 1400, 280], [1400, 280, 1200, 220], [1200, 220, 1300, 100],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={`cl-${i}`} x1={x1} y1={baseY + y1} x2={x2} y2={baseY + y2} stroke="currentColor" strokeWidth="0.5" opacity="0.25" />
      ))}
      {/* Tiny label */}
      <text x="900" y={baseY + 350} fontSize="7" fontFamily="var(--font-sans)" fill="currentColor" opacity="0.35" letterSpacing="0.15em" textAnchor="middle">CONNECT</text>
    </g>
  );
}

// ──────────────────────────────────────────────
// Main component
// ──────────────────────────────────────────────
export function InteractiveBackground() {
  const layerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const isFine = useFinePointer();
  const reducedMotion = useReducedMotionSync();

  useEffect(() => {
    if (!isFine || reducedMotion) return;

    const el = layerRef.current;
    if (!el) return;

    let hasEntered = false;
    const onEnter = () => { 
      hasEntered = true;
      gsap.to(el, { opacity: 1, duration: 0.25, ease: "power2.out" }); 
    };
    const onLeave = () => { 
      hasEntered = false;
      gsap.to(el, { opacity: 0, duration: 0.45, ease: "power2.inOut" }); 
    };

    const onMove = (e: MouseEvent) => {
      if (!hasEntered) onEnter();
      
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.setProperty("--bg-reveal-x", `${e.clientX}px`);
        el.style.setProperty("--bg-reveal-y", `${e.clientY}px`);
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseenter", onEnter);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseleave", onLeave);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isFine, reducedMotion]);

  // Render nothing on touch / reduced-motion
  if (!isFine || reducedMotion) return null;

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 text-[var(--color-ink-secondary)]"
      style={{
        opacity: 0,
        "--bg-reveal-x": "50vw",
        "--bg-reveal-y": "50vh",
        WebkitMaskImage: "radial-gradient(circle 180px at var(--bg-reveal-x) var(--bg-reveal-y), rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 50%, transparent 100%)",
        maskImage: "radial-gradient(circle 180px at var(--bg-reveal-x) var(--bg-reveal-y), rgba(0,0,0,1) 0%, rgba(0,0,0,0.5) 50%, transparent 100%)",
      } as React.CSSProperties}
    >
      <svg
        viewBox="0 0 1920 5000"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-[500vh]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <HeroArtwork />
        <ProjectsArtwork />
        <AboutArtwork />
        <ExperienceArtwork />
        <ContactArtwork />
      </svg>
    </div>
  );
}
