import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { siteConfig } from "../../config/siteConfig";

export default function AutoScrollController() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const frameRef = useRef(null);
  const resumeTimerRef = useRef(null);
  const lastInteractionRef = useRef(0);

  useEffect(() => {
    const settings = siteConfig.autoScroll;
    if (!settings.enabled || prefersReducedMotion) return undefined;

    lastInteractionRef.current = performance.now() + settings.startDelay;

    const markInteraction = () => {
      lastInteractionRef.current = performance.now();
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = window.setTimeout(() => {
        lastInteractionRef.current = 0;
      }, settings.resumeDelay);
    };

    const tick = (time) => {
      const journey = document.querySelector(".scroll-bottle-journey");
      const rect = journey?.getBoundingClientRect();
      const pinned = Boolean(rect && rect.top <= 1 && rect.bottom > window.innerHeight);
      const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - settings.bottomOffset;
      const paused = lastInteractionRef.current && time - lastInteractionRef.current < settings.resumeDelay;

      if (!document.hidden && !pinned && !nearBottom && !paused) {
        window.scrollBy(0, settings.speed);
      }
      frameRef.current = requestAnimationFrame(tick);
    };

    const events = ["wheel", "touchstart", "pointerdown", "keydown"];
    events.forEach((event) => window.addEventListener(event, markInteraction, { passive: true }));
    frameRef.current = requestAnimationFrame(tick);

    return () => {
      events.forEach((event) => window.removeEventListener(event, markInteraction));
      window.clearTimeout(resumeTimerRef.current);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [prefersReducedMotion]);

  return null;
}
