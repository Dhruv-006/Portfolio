"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { useReducedMotion } from "./useReducedMotion";

export function useCursorProximity() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Only run on desktop/fine pointers
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer || prefersReducedMotion) return;

    // Use a small timeout to ensure the DOM is ready, or use mutation observer if elements are dynamic.
    // For now, selecting all '.magnetic' elements on mount should catch statically rendered ones.
    const setupMagnetic = () => {
      const magneticElements = document.querySelectorAll<HTMLElement>(".magnetic");
      if (magneticElements.length === 0) return null;

      // Create GSAP quickTo setters for each element for high performance
      const elementsData = Array.from(magneticElements).map((el) => {
        // Get the magnetic strength (optional data attribute, default 1)
        const strength = parseFloat(el.getAttribute("data-magnetic-strength") || "1");
        // Get max distance for effect (default 250px)
        const radius = parseFloat(el.getAttribute("data-magnetic-radius") || "250");
        
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });

        return { el, xTo, yTo, strength, radius };
      });

      const handleMouseMove = (e: MouseEvent) => {
        const { clientX: mx, clientY: my } = e;

        elementsData.forEach((data) => {
          const { el, xTo, yTo, strength, radius } = data;
          const rect = el.getBoundingClientRect();
          
          // Calculate center of element
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;

          // Calculate distance from cursor to center of element
          const dx = mx - cx;
          const dy = my - cy;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < radius) {
            // Inside radius: calculate pull
            // Normalized distance: 0 is center, 1 is edge of radius
            const normalized = 1 - distance / radius;
            
            // Max movement in pixels
            const maxMove = 20 * strength;
            
            // Calculate target offset
            const tx = dx * normalized * 0.1 * strength;
            const ty = dy * normalized * 0.1 * strength;

            // Clamp
            const clampedX = Math.max(-maxMove, Math.min(maxMove, tx));
            const clampedY = Math.max(-maxMove, Math.min(maxMove, ty));

            xTo(clampedX);
            yTo(clampedY);
          } else {
            // Outside radius: reset to 0
            xTo(0);
            yTo(0);
          }
        });
      };

      window.addEventListener("mousemove", handleMouseMove, { passive: true });

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        // Reset all elements
        elementsData.forEach(({ xTo, yTo }) => {
          xTo(0);
          yTo(0);
        });
      };
    };

    // Use a small delay to let other components render
    const timeoutId = setTimeout(() => {
      setupMagnetic();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [prefersReducedMotion]);
}
